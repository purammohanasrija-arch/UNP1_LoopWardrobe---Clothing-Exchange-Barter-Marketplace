import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleAuthProvider } from "../lib/firebase";
function calculateDistanceMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}
const DEFAULT_COORDS = { lat: 40.7282, lng: -73.9538 };
const defaultFilters = {
  search: "",
  category: "all",
  location: "all",
  size: "all",
  condition: "all",
  brandTier: "all",
  maxDistance: 50,
  maxEstimatedValue: 500,
  exchangePreference: "all",
  sortBy: "distance"
};
function parseRouteFromLocation(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/browse") {
    return { page: "browse", itemId: null, swapId: null, editingItemId: null };
  }
  if (clean === "/login") return { page: "login", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/dashboard") return { page: "dashboard", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/add-item") return { page: "add-item", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/calculator") return { page: "calculator", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/admin") return { page: "admin", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/prd") return { page: "prd", itemId: null, swapId: null, editingItemId: null };
  if (clean === "/chat") return { page: "chat", itemId: null, swapId: null, editingItemId: null };
  if (clean.startsWith("/chat/")) {
    return {
      page: "chat",
      itemId: null,
      swapId: decodeURIComponent(clean.slice(6)),
      editingItemId: null
    };
  }
  if (clean.startsWith("/item/")) {
    return {
      page: "item-detail",
      itemId: decodeURIComponent(clean.slice(6)),
      swapId: null,
      editingItemId: null
    };
  }
  if (clean.startsWith("/request-swap/")) {
    return {
      page: "request-swap",
      itemId: decodeURIComponent(clean.slice(14)),
      swapId: null,
      editingItemId: null
    };
  }
  if (clean.startsWith("/edit-item/")) {
    return {
      page: "edit-item",
      itemId: null,
      swapId: null,
      editingItemId: decodeURIComponent(clean.slice(11))
    };
  }
  return { page: "browse", itemId: null, swapId: null, editingItemId: null };
}
function buildUrlForRoute(page, itemId, swapId, editingItemId) {
  switch (page) {
    case "browse":
      return "/browse";
    case "login":
      return "/login";
    case "item-detail":
      return itemId ? `/item/${encodeURIComponent(itemId)}` : "/browse";
    case "request-swap":
      return itemId ? `/request-swap/${encodeURIComponent(itemId)}` : "/browse";
    case "edit-item":
      return editingItemId ? `/edit-item/${encodeURIComponent(editingItemId)}` : "/dashboard";
    case "chat":
      return swapId ? `/chat/${encodeURIComponent(swapId)}` : "/chat";
    case "dashboard":
      return "/dashboard";
    case "add-item":
      return "/add-item";
    case "calculator":
      return "/calculator";
    case "admin":
      return "/admin";
    case "prd":
      return "/prd";
    default:
      return "/browse";
  }
}
const AppContext = createContext(void 0);
const AppProvider = ({ children }) => {
  const initialRoute = parseRouteFromLocation(window.location.pathname);
  const [authToken, setAuthToken] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [messages, setMessages] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [savedItemIds, setSavedItemIds] = useState([]);
  const [adminAnalytics, setAdminAnalytics] = useState(null);
  const [currentPage, setCurrentPageState] = useState(initialRoute.page);
  const [selectedItemId, setSelectedItemId] = useState(initialRoute.itemId);
  const [selectedSwapId, setSelectedSwapId] = useState(initialRoute.swapId);
  const [editingItemId, setEditingItemId] = useState(initialRoute.editingItemId);
  const [filters, setFilters] = useState(defaultFilters);
  const [authNotice, setAuthNotice] = useState(null);
  const [redirectAfterLogin, setRedirectAfterLogin] = useState(null);
  const isManualAuthRef = useRef(false);
  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/+$/, "");
  const apiFetch = useCallback(
    async (url, options = {}, overrideToken) => {
      let tokenToUse = overrideToken !== void 0 ? overrideToken : authToken;
      if (overrideToken === void 0 && auth.currentUser && !tokenToUse) {
        tokenToUse = await auth.currentUser.getIdToken();
      } else if (overrideToken === void 0 && auth.currentUser && tokenToUse && tokenToUse.split(".").length === 3) {
        tokenToUse = await auth.currentUser.getIdToken();
      }
      const headers = new Headers(options.headers);
      if (!headers.has("Content-Type") && options.body) {
        headers.set("Content-Type", "application/json");
      }
      if (tokenToUse) {
        headers.set("Authorization", `Bearer ${tokenToUse}`);
      }
      const targetUrl = url.startsWith("/") && apiBaseUrl ? `${apiBaseUrl}${url}` : url;
      const res = await fetch(targetUrl, { ...options, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      return data;
    },
    [apiBaseUrl, authToken]
  );
  const loadBootstrap = useCallback(
    async (overrideToken) => {
      setIsLoading(true);
      try {
        const data = await apiFetch("/api/bootstrap", { method: "GET" }, overrideToken);
        setCurrentUser(data.currentUser);
        setUsers(data.users);
        setItems(data.items);
        setSwaps(data.swaps);
        setMessages(data.messages);
        setDisputes(data.disputes);
        setSavedItemIds(data.savedItemIds);
      } finally {
        setIsLoading(false);
      }
    },
    [apiFetch]
  );
  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!active || isManualAuthRef.current) return;
      if (firebaseUser) {
        try {
          const idToken = await firebaseUser.getIdToken();
          if (!active || isManualAuthRef.current) return;
          setAuthToken(idToken);
          await loadBootstrap(idToken);
        } catch {
          if (active && !isManualAuthRef.current) {
            await loadBootstrap(null);
          }
        }
      } else {
        await loadBootstrap(null);
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [loadBootstrap]);
  const pushRoute = useCallback(
    (page, itemId = selectedItemId, swapId = selectedSwapId, editId = editingItemId) => {
      const nextUrl = buildUrlForRoute(page, itemId, swapId, editId);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({ page, itemId, swapId, editId }, "", nextUrl);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [editingItemId, selectedItemId, selectedSwapId]
  );
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromLocation(window.location.pathname);
      setCurrentPageState(parsed.page);
      setSelectedItemId(parsed.itemId);
      setSelectedSwapId(parsed.swapId);
      setEditingItemId(parsed.editingItemId);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const setCurrentPage = useCallback(
    (page) => {
      setCurrentPageState(page);
      pushRoute(page, selectedItemId, selectedSwapId, editingItemId);
    },
    [editingItemId, pushRoute, selectedItemId, selectedSwapId]
  );
  const requireLoginAndNavigate = useCallback(
    (target, notice) => {
      if (currentUser) return true;
      setRedirectAfterLogin(target);
      setAuthNotice(notice || "Please sign in or create an account to continue.");
      setCurrentPageState("login");
      pushRoute("login", null, null, null);
      return false;
    },
    [currentUser, pushRoute]
  );
  const finishAuthSuccess = useCallback(
    async (token, user) => {
      setAuthToken(token);
      setCurrentUser(user);
      setAuthNotice(null);
      await loadBootstrap(token);
      if (redirectAfterLogin) {
        const dest = redirectAfterLogin;
        setRedirectAfterLogin(null);
        if (dest.itemId !== void 0) setSelectedItemId(dest.itemId ?? null);
        if (dest.swapId !== void 0) setSelectedSwapId(dest.swapId ?? null);
        setCurrentPageState(dest.page);
        pushRoute(
          dest.page,
          dest.itemId ?? null,
          dest.swapId ?? null,
          null
        );
      } else if (user.isAdmin && currentPage === "admin") {
        setCurrentPageState("admin");
        pushRoute("admin", null, null, null);
      } else {
        setCurrentPageState("browse");
        pushRoute("browse", null, null, null);
      }
    },
    [currentPage, loadBootstrap, pushRoute, redirectAfterLogin]
  );
  const loginWithGoogle = async () => {
    isManualAuthRef.current = true;
    try {
      const credential = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await credential.user.getIdToken();
      const res = await apiFetch(
        "/api/auth/firebase",
        { method: "POST" },
        idToken
      );
      await finishAuthSuccess(idToken, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const loginWithPassword = async (email, password) => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      await finishAuthSuccess(res.token, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const registerAccount = async (data) => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(data)
      });
      await finishAuthSuccess(res.token, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const signInDemoSwapper = async (userId) => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      const res = await apiFetch("/api/auth/demo", {
        method: "POST",
        body: JSON.stringify({ userId })
      });
      await finishAuthSuccess(res.token, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const getAdminStatus = async () => {
    return apiFetch("/api/auth/admin-status", {
      method: "GET"
    });
  };
  const claimAdminPasscode = async (password) => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      const res = await apiFetch("/api/auth/admin-claim", {
        method: "POST",
        body: JSON.stringify({ password })
      });
      await finishAuthSuccess(res.token, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const loginAsAdmin = async (password) => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      const res = await apiFetch("/api/auth/admin-login", {
        method: "POST",
        body: JSON.stringify({ password })
      });
      await finishAuthSuccess(res.token, res.user);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const logout = async () => {
    isManualAuthRef.current = true;
    try {
      await signOut(auth).catch(() => {
      });
      try {
        await apiFetch("/api/auth/logout", { method: "POST" });
      } catch {
      }
      setAuthToken(null);
      setCurrentUser(null);
      setAdminAnalytics(null);
      setRedirectAfterLogin(null);
      await loadBootstrap(null);
      setCurrentPageState("browse");
      pushRoute("browse", null, null, null);
    } finally {
      isManualAuthRef.current = false;
    }
  };
  const updateProfile = async (data) => {
    const res = await apiFetch("/api/profile", {
      method: "PATCH",
      body: JSON.stringify(data)
    });
    setCurrentUser(res.user);
    setUsers((prev) => prev.map((u) => u.id === res.user.id ? res.user : u));
  };
  const navigateToItem = (itemId) => {
    setSelectedItemId(itemId);
    setCurrentPageState("item-detail");
    pushRoute("item-detail", itemId, selectedSwapId, editingItemId);
    void apiFetch(`/api/items/${encodeURIComponent(itemId)}/view`, {
      method: "POST"
    }).then((res) => {
      setItems(
        (prev) => prev.map((item) => item.id === itemId ? { ...item, viewsCount: res.viewsCount } : item)
      );
    }).catch(() => {
    });
  };
  const navigateToSwapRequest = (itemId) => {
    if (!requireLoginAndNavigate(
      { page: "request-swap", itemId },
      "Sign in to propose a clothing barter exchange."
    )) {
      return;
    }
    setSelectedItemId(itemId);
    setCurrentPageState("request-swap");
    pushRoute("request-swap", itemId, selectedSwapId, editingItemId);
  };
  const navigateToEditItem = (itemId) => {
    if (!requireLoginAndNavigate(
      { page: "edit-item", itemId },
      "Sign in to edit your clothing listing."
    )) {
      return;
    }
    setEditingItemId(itemId);
    setCurrentPageState("edit-item");
    pushRoute("edit-item", selectedItemId, selectedSwapId, itemId);
  };
  const navigateToChat = (swapId) => {
    if (!requireLoginAndNavigate(
      { page: "chat", swapId },
      "Sign in to view and negotiate your swap threads."
    )) {
      return;
    }
    setSelectedSwapId(swapId);
    setCurrentPageState("chat");
    pushRoute("chat", selectedItemId, swapId, editingItemId);
  };
  const resetFilters = () => setFilters(defaultFilters);
  const getItemDistance = useCallback(
    (item) => {
      const origin = currentUser ? { lat: currentUser.lat, lng: currentUser.lng } : DEFAULT_COORDS;
      return calculateDistanceMiles(origin.lat, origin.lng, item.location.lat, item.location.lng);
    },
    [currentUser]
  );
  const addItem = async (itemData) => {
    const res = await apiFetch("/api/items", {
      method: "POST",
      body: JSON.stringify(itemData)
    });
    setItems((prev) => [res.item, ...prev]);
    return res.item;
  };
  const updateItem = async (id, updates) => {
    const res = await apiFetch(`/api/items/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(updates)
    });
    setItems((prev) => prev.map((item) => item.id === id ? res.item : item));
    return res.item;
  };
  const deleteItem = async (id) => {
    await apiFetch(`/api/items/${encodeURIComponent(id)}`, { method: "DELETE" });
    setItems((prev) => prev.filter((item) => item.id !== id));
    setSavedItemIds((prev) => prev.filter((x) => x !== id));
  };
  const toggleSaveItem = async (id) => {
    if (!currentUser) {
      requireLoginAndNavigate(
        { page: currentPage, itemId: selectedItemId },
        "Sign in to save garments to your personal wishlist."
      );
      return;
    }
    const res = await apiFetch(
      `/api/items/${encodeURIComponent(id)}/save`,
      { method: "POST" }
    );
    setSavedItemIds(res.savedItemIds);
    setItems(
      (prev) => prev.map((item) => item.id === id ? { ...item, savedCount: res.savedCount } : item)
    );
  };
  const createSwapRequest = async (data) => {
    const res = await apiFetch("/api/swaps", {
      method: "POST",
      body: JSON.stringify(data)
    });
    setSwaps((prev) => [res.swap, ...prev]);
    setMessages((prev) => [...prev, res.message]);
    setItems(
      (prev) => prev.map(
        (item) => res.updatedItemIds.includes(item.id) ? { ...item, status: "pending_swap" } : item
      )
    );
    return res.swap;
  };
  const applySwapPatchResponse = (res) => {
    setSwaps((prev) => prev.map((s) => s.id === res.swap.id ? res.swap : s));
    const newMsg = res.message;
    if (newMsg) {
      setMessages((prev) => [...prev, newMsg]);
    }
    setItems(res.items);
    if (res.users) {
      setUsers(res.users);
      if (currentUser) {
        const refreshed = res.users.find((u) => u.id === currentUser.id);
        if (refreshed) {
          setCurrentUser(
            (prev) => prev ? { ...refreshed, email: prev.email } : prev
          );
        }
      }
    }
  };
  const updateSwapStatus = async (swapId, status) => {
    const res = await apiFetch(`/api/swaps/${encodeURIComponent(swapId)}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "update_status", status })
    });
    applySwapPatchResponse(res);
  };
  const updateSwapOffer = async (swapId, offeredItemIds) => {
    const res = await apiFetch(`/api/swaps/${encodeURIComponent(swapId)}/offer`, {
      method: "PATCH",
      body: JSON.stringify({ offeredItemIds })
    });
    applySwapPatchResponse(res);
  };
  const confirmAgreement = async (swapId) => {
    const res = await apiFetch(`/api/swaps/${encodeURIComponent(swapId)}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "confirm_agreement" })
    });
    applySwapPatchResponse(res);
  };
  const bookCourier = async (swapId, trackingNum, provider) => {
    const res = await apiFetch(`/api/swaps/${encodeURIComponent(swapId)}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "book_courier", trackingNum, provider })
    });
    applySwapPatchResponse(res);
  };
  const sendMessage = async (swapRequestId, text, type = "text", metadata) => {
    const res = await apiFetch(
      `/api/swaps/${encodeURIComponent(swapRequestId)}/messages`,
      {
        method: "POST",
        body: JSON.stringify({ text, type, metadata })
      }
    );
    setMessages((prev) => [...prev, res.message]);
    setSwaps(
      (prev) => prev.map(
        (s) => s.id === swapRequestId ? { ...s, updatedAt: res.message.timestamp } : s
      )
    );
  };
  const createDispute = async (data) => {
    const res = await apiFetch("/api/disputes", {
      method: "POST",
      body: JSON.stringify(data)
    });
    setDisputes((prev) => [res.dispute, ...prev]);
    setSwaps(
      (prev) => prev.map(
        (s) => s.id === data.swapRequestId ? { ...s, disputeId: res.dispute.id } : s
      )
    );
    return res.dispute;
  };
  const fetchAdminOverview = useCallback(async () => {
    const res = await apiFetch("/api/admin/overview", { method: "GET" });
    setAdminAnalytics(res.analytics);
    setUsers(res.users);
    setItems(res.items);
    setSwaps(res.swaps);
    setDisputes(res.disputes);
  }, [apiFetch]);
  const moderateUser = async (userId, updates) => {
    const res = await apiFetch(
      `/api/admin/users/${encodeURIComponent(userId)}`,
      {
        method: "PATCH",
        body: JSON.stringify(updates)
      }
    );
    setUsers((prev) => prev.map((u) => u.id === userId ? res.user : u));
    setAdminAnalytics(res.analytics);
  };
  const resolveDispute = async (disputeId, resolution, adminNotes, status = "resolved") => {
    const res = await apiFetch(
      `/api/admin/disputes/${encodeURIComponent(disputeId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status, resolution, adminNotes })
      }
    );
    setDisputes((prev) => prev.map((d) => d.id === disputeId ? res.dispute : d));
    setAdminAnalytics(res.analytics);
  };
  const getUserItems = (userId) => items.filter((item) => item.userId === userId);
  const getUserSwaps = (userId) => {
    const inbound = swaps.filter((s) => s.receiverId === userId && s.status !== "completed");
    const outbound = swaps.filter((s) => s.requesterId === userId && s.status !== "completed");
    const completed = swaps.filter(
      (s) => (s.receiverId === userId || s.requesterId === userId) && s.status === "completed"
    );
    return { inbound, outbound, completed };
  };
  return <AppContext.Provider
    value={{
      currentUser,
      authToken,
      isLoading,
      users,
      items,
      swaps,
      messages,
      disputes,
      savedItemIds,
      currentPage,
      selectedItemId,
      selectedSwapId,
      editingItemId,
      filters,
      authNotice,
      adminAnalytics,
      setCurrentPage,
      requireLoginAndNavigate,
      navigateToItem,
      navigateToSwapRequest,
      navigateToEditItem,
      navigateToChat,
      clearAuthNotice: () => setAuthNotice(null),
      setFilters,
      resetFilters,
      loginWithGoogle,
      loginWithPassword,
      registerAccount,
      signInDemoSwapper,
      getAdminStatus,
      claimAdminPasscode,
      loginAsAdmin,
      logout,
      updateProfile,
      addItem,
      updateItem,
      deleteItem,
      toggleSaveItem,
      createSwapRequest,
      updateSwapStatus,
      updateSwapOffer,
      confirmAgreement,
      bookCourier,
      sendMessage,
      createDispute,
      fetchAdminOverview,
      moderateUser,
      resolveDispute,
      getUserItems,
      getUserSwaps,
      getItemDistance
    }}
  >
      {children}
    </AppContext.Provider>;
};
const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
export {
  AppProvider,
  calculateDistanceMiles,
  useApp
};
