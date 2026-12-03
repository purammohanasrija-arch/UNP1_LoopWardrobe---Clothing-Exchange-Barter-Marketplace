import { useState } from "react";
import {
  Layers,
  ArrowLeftRight,
  Plus,
  Leaf,
  Clock,
  MapPin,
  CheckCircle2,
  Heart,
  Trash2,
  MessageSquare,
  Pencil,
  X,
  Upload,
  AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
const DashboardPage = () => {
  const {
    currentUser,
    items,
    users,
    getUserItems,
    getUserSwaps,
    updateSwapStatus,
    deleteItem,
    updateItem,
    updateProfile,
    navigateToItem,
    navigateToEditItem,
    navigateToChat,
    setCurrentPage,
    savedItemIds,
    toggleSaveItem
  } = useApp();
  const [activeTab, setActiveTab] = useState("listings");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileNeighborhood, setProfileNeighborhood] = useState("");
  const [profileLocation, setProfileLocation] = useState("");
  const [profileBio, setProfileBio] = useState("");
  const [profileAvatar, setProfileAvatar] = useState("");
  const [profileError, setProfileError] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);
  if (!currentUser) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-stone-900">
          Sign In to Open Your Wardrobe Dashboard
        </h2>
        <p className="text-xs text-stone-500">
          Manage your clothing listings, inbound and outbound swap proposals, saved wishlist, and
          personal profile.
        </p>
        <button
      onClick={() => setCurrentPage("login")}
      className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition"
    >
          Sign In / Register
        </button>
      </div>;
  }
  const myItems = getUserItems(currentUser.id);
  const mySwaps = getUserSwaps(currentUser.id);
  const savedItems = items.filter((i) => savedItemIds.includes(i.id));
  const openProfileEditor = () => {
    setProfileName(currentUser.name);
    setProfileNeighborhood(currentUser.neighborhood);
    setProfileLocation(currentUser.location);
    setProfileBio(currentUser.bio);
    setProfileAvatar(currentUser.avatar);
    setProfileError(null);
    setShowProfileModal(true);
  };
  const handleAvatarUpload = (e) => {
    setProfileError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setProfileError("Avatar must be PNG, JPEG, or WebP.");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setProfileError("Avatar photo must be smaller than 1.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfileAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileError(null);
    setSavingProfile(true);
    try {
      await updateProfile({
        name: profileName,
        neighborhood: profileNeighborhood,
        location: profileLocation,
        bio: profileBio,
        avatar: profileAvatar
      });
      setShowProfileModal(false);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : "Could not update profile.");
    } finally {
      setSavingProfile(false);
    }
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {
    /* User Profile & Sustainability Impact Banner */
  }
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <img
    src={currentUser.avatar}
    alt={currentUser.name}
    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-stone-200"
  />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-editorial text-2xl font-bold text-stone-900">
                  {currentUser.name}
                </h1>
                <span className="text-xs text-stone-500 font-mono">{currentUser.username}</span>
                {currentUser.isAdmin && <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                    Admin
                  </span>}
                <button
    onClick={openProfileEditor}
    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-[11px] font-semibold text-stone-700 transition"
  >
                  <Pencil className="w-3 h-3" />
                  <span>Edit Profile</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mt-1">
                {currentUser.email && <>
                    <span className="font-medium text-stone-700">{currentUser.email}</span>
                    <span>·</span>
                  </>}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  {currentUser.neighborhood}, {currentUser.location}
                </span>
                <span>·</span>
                <span className="font-semibold text-stone-800">{currentUser.rating} ★ Rating</span>
                <span>·</span>
                <span>Member since {currentUser.memberSince}</span>
              </div>

              <p className="text-xs text-stone-600 mt-2 max-w-xl">{currentUser.bio}</p>

              <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-stone-500">
                <span className="text-stone-400 font-semibold uppercase text-[10px]">Badges:</span>
                {currentUser.badges.map((b) => <span
    key={b}
    className="text-emerald-800 font-medium bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100"
  >
                    {b}
                  </span>)}
              </div>
            </div>
          </div>

          <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 border border-stone-800 min-w-[280px]">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-3">
              <Leaf className="w-4 h-4" />
              <span>Your Ecological Footprint Diverted</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-stone-800/80 p-2.5 rounded-xl border border-stone-700/50">
                <div className="text-xl font-bold text-white">
                  {currentUser.ecoImpact.co2SavedKg} kg
                </div>
                <div className="text-[10px] text-stone-400">CO₂ Diverted</div>
              </div>
              <div className="bg-stone-800/80 p-2.5 rounded-xl border border-stone-700/50">
                <div className="text-xl font-bold text-white">
                  {(currentUser.ecoImpact.waterSavedLiters / 1e3).toFixed(1)}k L
                </div>
                <div className="text-[10px] text-stone-400">Water Conserved</div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-300">
              <span>Circulated garments:</span>
              <span className="font-bold text-emerald-400">
                {currentUser.ecoImpact.itemsCirculated} pieces
              </span>
            </div>
          </div>
        </div>
      </div>

      {
    /* Wardrobe Navigation Tabs */
  }
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-stone-200">
        <button
    onClick={() => setActiveTab("listings")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${activeTab === "listings" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <Layers className="w-4 h-4" />
          <span>My Listed Clothes ({myItems.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("inbound")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition relative ${activeTab === "inbound" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <ArrowLeftRight className="w-4 h-4" />
          <span>Inbound Swap Requests ({mySwaps.inbound.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("outbound")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${activeTab === "outbound" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <Clock className="w-4 h-4" />
          <span>Outbound Requests ({mySwaps.outbound.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("completed")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${activeTab === "completed" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <CheckCircle2 className="w-4 h-4" />
          <span>Completed Trades ({mySwaps.completed.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("saved")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${activeTab === "saved" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <Heart className="w-4 h-4" />
          <span>Saved Wishlist ({savedItems.length})</span>
        </button>
      </div>

      {
    /* Tab 1: My Listed Clothes */
  }
      {activeTab === "listings" && <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-700">
              Your Wardrobe Listings
            </h2>
            <button
    onClick={() => setCurrentPage("add-item")}
    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-600 transition shadow-xs"
  >
              <Plus className="w-4 h-4" />
              <span>List New Garment</span>
            </button>
          </div>

          {myItems.length === 0 ? <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
              <Layers className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h3 className="font-editorial text-lg font-bold text-stone-900">
                Your wardrobe is empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto mb-4">
                List the jackets, knits, or pants hanging in your closet to start trading with other
                swappers.
              </p>
              <button
    onClick={() => setCurrentPage("add-item")}
    className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold"
  >
                Create First Listing
              </button>
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myItems.map((item) => <div
    key={item.id}
    className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs flex flex-col justify-between"
  >
                  <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
                    <img
    src={item.images[0]}
    alt={item.title}
    className="w-full h-full object-cover"
  />
                    <div className="absolute top-3 left-3 bg-stone-900/80 text-white text-xs font-bold px-2 py-0.5 rounded">
                      ${item.estimatedValue} Swap Value
                    </div>
                    <div
    className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.status === "available" ? "bg-emerald-100 text-emerald-800" : item.status === "pending_swap" ? "bg-amber-100 text-amber-800" : "bg-stone-200 text-stone-700"}`}
  >
                      {item.status.replace("_", " ")}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="text-xs text-stone-500">
                        {item.brand} · Size {item.size} · {item.condition}
                      </div>
                      <h4
    onClick={() => navigateToItem(item.id)}
    className="font-semibold text-sm text-stone-900 hover:text-emerald-700 cursor-pointer transition mt-0.5"
  >
                        {item.title}
                      </h4>
                      <p className="text-xs text-stone-500 mt-1 line-clamp-2">{item.description}</p>
                    </div>

                    {confirmDeleteId === item.id ? <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between text-xs gap-2">
                        <span className="text-red-800 font-medium">Delete listing?</span>
                        <div className="flex gap-1.5 shrink-0">
                          <button
    onClick={() => setConfirmDeleteId(null)}
    className="px-2 py-1 bg-white border border-stone-200 rounded text-stone-700"
  >
                            Cancel
                          </button>
                          <button
    onClick={() => {
      void deleteItem(item.id);
      setConfirmDeleteId(null);
    }}
    className="px-2 py-1 bg-red-600 text-white rounded font-semibold"
  >
                            Delete
                          </button>
                        </div>
                      </div> : <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                        <button
    onClick={() => navigateToItem(item.id)}
    className="text-stone-600 hover:text-stone-950 font-semibold"
  >
                          View
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
    onClick={() => navigateToEditItem(item.id)}
    className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-medium"
  >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
    onClick={() => {
      void updateItem(item.id, {
        status: item.status === "available" ? "pending_swap" : "available"
      });
    }}
    className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs"
  >
                            {item.status === "available" ? "Pause" : "Activate"}
                          </button>
                          <button
    onClick={() => setConfirmDeleteId(item.id)}
    className="p-1.5 text-stone-400 hover:text-red-600 transition"
    title="Delete listing"
  >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>}
                  </div>
                </div>)}
            </div>}
        </div>}

      {
    /* Tab 2: Inbound Swap Requests */
  }
      {activeTab === "inbound" && <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-700">
            Received Swap Proposals ({mySwaps.inbound.length})
          </h2>

          {mySwaps.inbound.length === 0 ? <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-500">No inbound swap proposals right now.</p>
            </div> : <div className="space-y-4">
              {mySwaps.inbound.map((swap) => {
    const requester = users.find((u) => u.id === swap.requesterId) || users[0];
    const target = items.find((i) => i.id === swap.requestedItemId);
    const offered = items.filter((i) => swap.offeredItemIds.includes(i.id));
    return <div
      key={swap.id}
      className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4"
    >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
                      <div className="flex items-center gap-3">
                        {requester && <>
                            <img
      src={requester.avatar}
      alt={requester.name}
      className="w-10 h-10 rounded-full object-cover ring-1 ring-stone-200"
    />
                            <div>
                              <div className="text-xs font-bold text-stone-900">
                                {requester.name} wants to swap
                              </div>
                              <div className="text-[11px] text-stone-500">
                                {requester.neighborhood} · {requester.rating} ★
                              </div>
                            </div>
                          </>}
                      </div>

                      <div className="flex items-center gap-2">
                        <span
      className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase ${swap.status === "accepted" ? "bg-emerald-100 text-emerald-800" : swap.status === "pending" ? "bg-amber-100 text-amber-800" : "bg-stone-100 text-stone-700"}`}
    >
                          {swap.status}
                        </span>
                        <span className="text-xs text-stone-400">
                          {new Date(swap.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
                        {target && <img
      src={target.images[0]}
      alt=""
      className="w-12 h-14 rounded-lg object-cover"
    />}
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-400">
                            They Want Your:
                          </span>
                          <div className="font-semibold text-stone-900">{target?.title}</div>
                          <div className="text-emerald-700 font-bold">
                            ${target?.estimatedValue} Swap Value
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
                        {offered[0] && <img
      src={offered[0].images[0]}
      alt=""
      className="w-12 h-14 rounded-lg object-cover"
    />}
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-400">
                            They Offer In Exchange ({offered.length} item{offered.length === 1 ? "" : "s"}):
                          </span>
                          <div className="font-semibold text-stone-900">
                            {offered.map((o) => o.title).join(" + ")}
                          </div>
                          <div className="text-emerald-700 font-bold">
                            ${offered.reduce((sum, o) => sum + o.estimatedValue, 0)} Swap Value
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-stone-50 rounded-xl text-xs text-stone-700 italic">
                      "{swap.initialMessage}"
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                      <button
      onClick={() => navigateToChat(swap.id)}
      className="px-3.5 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-stone-800 flex items-center gap-1.5"
    >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Negotiate & Chat</span>
                      </button>

                      {(swap.status === "pending" || swap.status === "negotiating") && <>
                          <button
      onClick={() => void updateSwapStatus(swap.id, "accepted")}
      className="px-3.5 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-600"
    >
                            Accept Swap
                          </button>
                          <button
      onClick={() => void updateSwapStatus(swap.id, "declined")}
      className="px-3 py-1.5 border border-stone-200 text-stone-600 rounded-lg text-xs font-semibold hover:bg-stone-50"
    >
                            Decline
                          </button>
                        </>}
                    </div>
                  </div>;
  })}
            </div>}
        </div>}

      {
    /* Tab 3: Outbound Requests */
  }
      {activeTab === "outbound" && <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-700">
            Your Sent Swap Proposals ({mySwaps.outbound.length})
          </h2>

          {mySwaps.outbound.length === 0 ? <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-500">You haven't sent any swap proposals yet.</p>
            </div> : <div className="space-y-4">
              {mySwaps.outbound.map((swap) => {
    const receiver = users.find((u) => u.id === swap.receiverId) || users[0];
    const target = items.find((i) => i.id === swap.requestedItemId);
    return <div
      key={swap.id}
      className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
                    <div className="flex items-center gap-3">
                      {target && <img
      src={target.images[0]}
      alt=""
      className="w-14 h-16 rounded-xl object-cover ring-1 ring-stone-200"
    />}
                      <div>
                        <div className="text-xs text-stone-500">
                          Requested from {receiver?.name}
                        </div>
                        <h4 className="font-semibold text-sm text-stone-900">{target?.title}</h4>
                        <div className="text-xs text-stone-400 mt-0.5">
                          Method: {swap.exchangeMethod}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
      className={`text-xs font-bold px-2.5 py-1 rounded uppercase ${swap.status === "accepted" ? "bg-emerald-100 text-emerald-800" : swap.status === "in_transit" ? "bg-blue-100 text-blue-800" : swap.status === "declined" || swap.status === "cancelled" ? "bg-stone-200 text-stone-700" : "bg-amber-100 text-amber-800"}`}
    >
                        {swap.status}
                      </span>
                      {(swap.status === "pending" || swap.status === "negotiating") && <button
      onClick={() => void updateSwapStatus(swap.id, "cancelled")}
      className="px-3 py-2 border border-stone-200 text-stone-600 rounded-lg text-xs font-semibold hover:bg-stone-50"
    >
                          Cancel Proposal
                        </button>}
                      <button
      onClick={() => navigateToChat(swap.id)}
      className="px-3.5 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-stone-800"
    >
                        Open Discussion
                      </button>
                    </div>
                  </div>;
  })}
            </div>}
        </div>}

      {
    /* Tab 4: Completed Trades & Impact */
  }
      {activeTab === "completed" && <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-700">
            Completed Circular Trades ({mySwaps.completed.length})
          </h2>

          {mySwaps.completed.length === 0 ? <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-500">No completed trades yet.</p>
            </div> : <div className="space-y-3">
              {mySwaps.completed.map((swap) => <div
    key={swap.id}
    className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex items-center justify-between"
  >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                      ✓
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-900">
                        Exchange Successfully Finalized
                      </div>
                      <div className="text-[11px] text-stone-500">
                        {swap.exchangeMethod} · Diverted 8.5 kg CO₂ emissions & 2,700 L water
                      </div>
                    </div>
                  </div>

                  <button
    onClick={() => navigateToChat(swap.id)}
    className="text-xs text-stone-600 hover:text-stone-900 font-semibold"
  >
                    View Conversation
                  </button>
                </div>)}
            </div>}
        </div>}

      {
    /* Tab 5: Saved Wishlist */
  }
      {activeTab === "saved" && <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-700">
            Saved Clothes ({savedItems.length})
          </h2>

          {savedItems.length === 0 ? <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-500">No saved items in your wishlist yet.</p>
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {savedItems.map((item) => <div
    key={item.id}
    onClick={() => navigateToItem(item.id)}
    className="bg-white rounded-2xl border border-stone-200 overflow-hidden cursor-pointer group shadow-xs"
  >
                  <div className="aspect-square bg-stone-100 overflow-hidden relative">
                    <img
    src={item.images[0]}
    alt=""
    className="w-full h-full object-cover group-hover:scale-103 transition"
  />
                    <button
    onClick={(e) => {
      e.stopPropagation();
      void toggleSaveItem(item.id);
    }}
    className="absolute top-2 right-2 p-1.5 rounded-md bg-white/80 text-red-600"
  >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                  <div className="p-3">
                    <div className="text-[11px] text-stone-500">
                      {item.brand} · Size {item.size}
                    </div>
                    <div className="text-xs font-semibold text-stone-900 truncate mt-0.5">
                      {item.title}
                    </div>
                    <div className="text-xs font-bold text-emerald-800 mt-1">
                      ${item.estimatedValue} Swap Value
                    </div>
                  </div>
                </div>)}
            </div>}
        </div>}

      {
    /* Edit Profile Modal */
  }
      {showProfileModal && <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-stone-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-editorial text-xl font-bold text-stone-900">
                Edit Swapper Profile
              </h3>
              <button
    onClick={() => setShowProfileModal(false)}
    className="text-stone-400 hover:text-stone-700"
  >
                <X className="w-4 h-4" />
              </button>
            </div>

            {profileError && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{profileError}</span>
              </div>}

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div className="flex items-center gap-4">
                <img
    src={profileAvatar || currentUser.avatar}
    alt="Avatar preview"
    className="w-16 h-16 rounded-2xl object-cover ring-1 ring-stone-200 shrink-0"
  />
                <div className="flex-1 space-y-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-semibold cursor-pointer hover:bg-stone-800">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo</span>
                    <input
    type="file"
    accept="image/png,image/jpeg,image/webp"
    onChange={handleAvatarUpload}
    className="hidden"
  />
                  </label>
                  <input
    type="url"
    placeholder="Or paste HTTPS avatar URL..."
    value={profileAvatar.startsWith("data:") ? "" : profileAvatar}
    onChange={(e) => setProfileAvatar(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Display Name *</label>
                <input
    type="text"
    required
    minLength={2}
    value={profileName}
    onChange={(e) => setProfileName(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl"
  />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Neighborhood</label>
                  <input
    type="text"
    required
    value={profileNeighborhood}
    onChange={(e) => setProfileNeighborhood(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl"
  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">City / Borough</label>
                  <input
    type="text"
    required
    value={profileLocation}
    onChange={(e) => setProfileLocation(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl"
  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Wardrobe Bio</label>
                <textarea
    rows={3}
    value={profileBio}
    onChange={(e) => setProfileBio(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl"
  />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
    type="button"
    onClick={() => setShowProfileModal(false)}
    className="px-4 py-2 border border-stone-200 rounded-xl text-stone-600 font-semibold"
  >
                  Cancel
                </button>
                <button
    type="submit"
    disabled={savingProfile}
    className="px-5 py-2 bg-emerald-700 text-white rounded-xl font-semibold hover:bg-emerald-600 disabled:opacity-50"
  >
                  {savingProfile ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>
        </div>}
    </div>;
};
export {
  DashboardPage
};
