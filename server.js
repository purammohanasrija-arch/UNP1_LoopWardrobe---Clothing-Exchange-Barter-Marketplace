import "dotenv/config";
import express from "express";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createServer as createViteServer } from "vite";
import { calculateSwapValue } from "./src/utils/calculator.js";
import {
  requireAdmin,
  requireAuth,
  resolveUserFromHeader,
  signSessionToken
} from "./src/middleware/auth.js";
import {
  getAdminUser,
  getUserByEmail,
  getUserRowById,
  mapUserRow
} from "./src/db/users.js";
import {
  addChatMessage,
  createClothingItem,
  createDisputeRecord,
  createLocalUser,
  createSwapAndMessage,
  deleteClothingItem,
  ensureSeeded,
  generateUniqueId,
  getAllDisputes,
  getAllItems,
  getAllMessages,
  getAllSwaps,
  getAllUsers,
  getAppSetting,
  getItemById,
  getSavedItemIdsForUser,
  getSwapById,
  incrementItemViews,
  moderateUserRecord,
  saveSwapUpdate,
  setAppSetting,
  syncItemsAvailability,
  toggleSavedItemForUser,
  updateClothingItem,
  updateDisputeRecord,
  updateUserProfile
} from "./src/db/repository.js";
const PORT = Number(process.env.PORT) || 3e3;
const NEIGHBORHOOD_COORDS = {
  greenpoint: { lat: 40.7282, lng: -73.9538 },
  williamsburg: { lat: 40.7178, lng: -73.9576 },
  "lower east side": { lat: 40.718, lng: -73.988 },
  astoria: { lat: 40.7644, lng: -73.9235 },
  soho: { lat: 40.7233, lng: -74.003 },
  bushwick: { lat: 40.6944, lng: -73.9213 },
  chelsea: { lat: 40.7465, lng: -74.0014 },
  parkslope: { lat: 40.6721, lng: -73.9778 },
  "park slope": { lat: 40.6721, lng: -73.9778 }
};
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPasswordHash(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const actualBuf = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}
function constantTimeStringMatch(a, b) {
  const digestA = crypto.createHash("sha256").update(a).digest();
  const digestB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}
function sanitizePublicUser(u) {
  return {
    ...u,
    email: ""
  };
}
function isSafeImageUrl(url) {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }
  const dataImagePattern = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
  return dataImagePattern.test(trimmed) && trimmed.length <= 28e5;
}
function resolveCoordsForNeighborhood(neighborhood) {
  const normalized = neighborhood.trim().toLowerCase();
  for (const [key, coords] of Object.entries(NEIGHBORHOOD_COORDS)) {
    if (normalized.includes(key)) {
      return coords;
    }
  }
  return { lat: 40.7178, lng: -73.9576 };
}
async function buildAdminAnalytics() {
  const [allUsers, allItems, allSwaps, allMessages, allDisputes] = await Promise.all([
    getAllUsers(),
    getAllItems(),
    getAllSwaps(),
    getAllMessages(),
    getAllDisputes()
  ]);
  const totalSwaps = allSwaps.length;
  const completedSwaps = allSwaps.filter((s) => s.status === "completed").length;
  const cancelledOrDeclined = allSwaps.filter(
    (s) => s.status === "declined" || s.status === "cancelled"
  ).length;
  const resolvedPool = completedSwaps + cancelledOrDeclined;
  const completionRate = resolvedPool > 0 ? Number((completedSwaps / resolvedPool * 100).toFixed(1)) : totalSwaps > 0 ? Number((completedSwaps / totalSwaps * 100).toFixed(1)) : 0;
  const localMeetups = allSwaps.filter((s) => s.exchangeMethod === "Local Meetup").length;
  const localMeetupRatio = totalSwaps > 0 ? Number((localMeetups / totalSwaps * 100).toFixed(1)) : 0;
  let deltaSum = 0;
  let deltaCount = 0;
  for (const swap of allSwaps) {
    const requested = allItems.find((i) => i.id === swap.requestedItemId);
    const offeredTotal = allItems.filter((i) => swap.offeredItemIds.includes(i.id)).reduce((sum, item) => sum + item.estimatedValue, 0);
    if (requested) {
      deltaSum += Math.abs(offeredTotal - requested.estimatedValue);
      deltaCount += 1;
    }
  }
  const avgValueDelta = deltaCount > 0 ? Number((deltaSum / deltaCount).toFixed(2)) : 0;
  const avgMessagesPerSwap = totalSwaps > 0 ? Number((allMessages.length / totalSwaps).toFixed(1)) : 0;
  const categoryCounts = {};
  for (const item of allItems) {
    categoryCounts[item.category] = (categoryCounts[item.category] ?? 0) + 1;
  }
  return {
    analytics: {
      completionRate,
      localMeetupRatio,
      avgValueDelta,
      avgMessagesPerSwap,
      totalUsers: allUsers.length,
      activeUsers: allUsers.filter((u) => u.status !== "suspended").length,
      totalListings: allItems.length,
      availableListings: allItems.filter((i) => i.status === "available").length,
      totalSwaps,
      completedSwaps,
      openDisputes: allDisputes.filter((d) => d.status !== "resolved").length,
      categoryCounts
    },
    users: allUsers,
    items: allItems,
    swaps: allSwaps,
    disputes: allDisputes
  };
}
async function startServer() {
  const app = express();
  const allowedOrigins = [
    ...(process.env.CORS_ORIGIN ?? "").split(","),
    process.env.APP_URL ?? ""
  ].map((origin) => origin.trim().replace(/\/+$/, "")).filter(Boolean);
  app.use((req, res, next) => {
    const requestOrigin = req.headers.origin?.replace(/\/+$/, "");
    if (requestOrigin && (allowedOrigins.includes("*") || allowedOrigins.includes(requestOrigin))) {
      res.setHeader("Access-Control-Allow-Origin", requestOrigin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    }
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });
  app.use(express.json({ limit: "4mb" }));
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.get("/api/bootstrap", async (req, res) => {
    try {
      await ensureSeeded();
      const authUser = await resolveUserFromHeader(req);
      const [allUsers, allItems] = await Promise.all([getAllUsers(), getAllItems()]);
      const publicUsers = allUsers.map(
        (u) => authUser && (authUser.isAdmin || authUser.id === u.id) ? u : sanitizePublicUser(u)
      );
      if (!authUser) {
        res.json({
          currentUser: null,
          users: publicUsers,
          items: allItems,
          swaps: [],
          messages: [],
          disputes: [],
          savedItemIds: []
        });
        return;
      }
      const [allSwaps, allMessages, allDisputes, savedItemIds] = await Promise.all([
        getAllSwaps(),
        getAllMessages(),
        getAllDisputes(),
        getSavedItemIdsForUser(authUser.id)
      ]);
      const visibleSwaps = authUser.isAdmin ? allSwaps : allSwaps.filter((s) => s.requesterId === authUser.id || s.receiverId === authUser.id);
      const visibleSwapIds = new Set(visibleSwaps.map((s) => s.id));
      const visibleMessages = authUser.isAdmin ? allMessages : allMessages.filter((m) => visibleSwapIds.has(m.swapRequestId));
      const visibleDisputes = authUser.isAdmin ? allDisputes : allDisputes.filter(
        (d) => d.reporterId === authUser.id || d.reportedUserId === authUser.id
      );
      res.json({
        currentUser: authUser,
        users: publicUsers,
        items: allItems,
        swaps: visibleSwaps,
        messages: visibleMessages,
        disputes: visibleDisputes,
        savedItemIds
      });
    } catch (error) {
      console.error("Bootstrap failed:", error);
      res.status(500).json({ error: "Unable to load marketplace data. Please try again later." });
    }
  });
  app.post("/api/auth/firebase", requireAuth, (req, res) => {
    res.json({ user: req.authUser });
  });
  app.get("/api/auth/admin-status", async (_req, res) => {
    try {
      await ensureSeeded();
      const configuredByEnv = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim());
      const storedAdminHash = await getAppSetting("admin_password_hash");
      res.json({
        configuredByEnv,
        claimed: Boolean(storedAdminHash)
      });
    } catch (error) {
      console.error("Admin status check failed:", error);
      res.status(500).json({ error: "Unable to check admin status." });
    }
  });
  app.post("/api/auth/admin-claim", async (req, res) => {
    try {
      await ensureSeeded();
      const envPasscode = process.env.ADMIN_PASSCODE?.trim();
      if (envPasscode) {
        res.status(409).json({
          error: "Admin passcode is configured by server environment. Use standard Admin Sign In."
        });
        return;
      }
      const existingHash = await getAppSetting("admin_password_hash");
      if (existingHash) {
        res.status(409).json({ error: "Admin passcode has already been claimed." });
        return;
      }
      const password = String(req.body?.password ?? "").trim();
      if (password.length < 8) {
        res.status(400).json({ error: "Admin passcode must be at least 8 characters." });
        return;
      }
      const adminUser = await getAdminUser();
      if (!adminUser) {
        res.status(404).json({ error: "Admin account not found." });
        return;
      }
      await setAppSetting("admin_password_hash", hashPassword(password));
      const token = signSessionToken(adminUser.id);
      res.status(201).json({ token, user: adminUser });
    } catch (error) {
      console.error("Admin claim failed:", error);
      res.status(500).json({ error: "Unable to claim admin access." });
    }
  });
  app.post("/api/auth/admin-login", async (req, res) => {
    try {
      await ensureSeeded();
      const password = String(req.body?.password ?? "");
      if (!password) {
        res.status(400).json({ error: "Passcode is required." });
        return;
      }
      const adminUser = await getAdminUser();
      if (!adminUser) {
        res.status(404).json({ error: "Admin account not found." });
        return;
      }
      const envPasscode = process.env.ADMIN_PASSCODE?.trim();
      const storedAdminHash = await getAppSetting("admin_password_hash");
      let authorized = false;
      if (envPasscode) {
        authorized = constantTimeStringMatch(password, envPasscode);
      } else if (storedAdminHash) {
        authorized = verifyPasswordHash(password, storedAdminHash);
      } else {
        res.status(403).json({
          error: "Admin access has not been claimed yet. Complete first-run setup first."
        });
        return;
      }
      if (!authorized) {
        res.status(401).json({ error: "Invalid admin passcode." });
        return;
      }
      const token = signSessionToken(adminUser.id);
      res.json({ token, user: adminUser });
    } catch (error) {
      console.error("Admin login failed:", error);
      res.status(500).json({ error: "Admin sign-in failed." });
    }
  });
  app.post("/api/auth/register", async (req, res) => {
    try {
      await ensureSeeded();
      const name = String(req.body?.name ?? "").trim();
      const email = String(req.body?.email ?? "").trim().toLowerCase();
      const password = String(req.body?.password ?? "");
      const neighborhood = String(req.body?.neighborhood ?? "").trim() || "Williamsburg";
      const location = String(req.body?.location ?? "").trim() || "Brooklyn, NY";
      const bio = String(req.body?.bio ?? "").trim() || "Passionate about circular fashion & clothing swaps.";
      const avatarInput = String(req.body?.avatar ?? "").trim();
      const defaultAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80";
      if (!name || name.length < 2) {
        res.status(400).json({ error: "Full name must be at least 2 characters." });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: "Please provide a valid email address." });
        return;
      }
      if (password.length < 8) {
        res.status(400).json({ error: "Password must be at least 8 characters." });
        return;
      }
      const existing = await getUserByEmail(email);
      if (existing) {
        res.status(409).json({ error: "An account with that email already exists." });
        return;
      }
      const avatar = avatarInput && isSafeImageUrl(avatarInput) ? avatarInput : defaultAvatar;
      const coords = resolveCoordsForNeighborhood(neighborhood);
      const cleanHandle = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 14);
      const newUser = await createLocalUser({
        id: generateUniqueId("user"),
        name,
        username: `@${cleanHandle || "swapper"}_${Math.floor(100 + Math.random() * 899)}`,
        email,
        avatar,
        bio,
        location,
        neighborhood,
        lat: coords.lat,
        lng: coords.lng,
        rating: 5,
        totalSwaps: 0,
        memberSince: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
        responseTime: "< 1 hour",
        badges: ["New Swapper", "Eco Starter"],
        isAdmin: false,
        isVerified: false,
        status: "active",
        ecoImpact: {
          co2SavedKg: 0,
          waterSavedLiters: 0,
          itemsCirculated: 0
        },
        passwordHash: hashPassword(password)
      });
      const token = signSessionToken(newUser.id);
      res.status(201).json({ token, user: newUser });
    } catch (error) {
      console.error("Register failed:", error);
      res.status(500).json({ error: "Registration failed. Please try again later." });
    }
  });
  app.post("/api/auth/login", async (req, res) => {
    try {
      await ensureSeeded();
      const email = String(req.body?.email ?? "").trim().toLowerCase();
      const password = String(req.body?.password ?? "");
      if (!email || !password) {
        res.status(400).json({ error: "Email and password are required." });
        return;
      }
      const row = await getUserByEmail(email);
      if (!row) {
        res.status(401).json({ error: "Invalid email or password." });
        return;
      }
      if (row.status === "suspended") {
        res.status(403).json({ error: "This account has been suspended by moderation." });
        return;
      }
      if (row.isAdmin) {
        res.status(403).json({ error: "Please sign in via the Admin Passcode portal." });
        return;
      }
      if (!row.passwordHash || !verifyPasswordHash(password, row.passwordHash)) {
        res.status(401).json({
          error: "Invalid credentials. Sign in with Google or use the Demo Swapper buttons below."
        });
        return;
      }
      const token = signSessionToken(row.id);
      res.json({ token, user: mapUserRow(row) });
    } catch (error) {
      console.error("Login failed:", error);
      res.status(500).json({ error: "Sign-in failed. Please try again later." });
    }
  });
  app.post("/api/auth/demo", async (req, res) => {
    try {
      await ensureSeeded();
      const userId = String(req.body?.userId ?? "").trim();
      const row = await getUserRowById(userId);
      if (!row) {
        res.status(404).json({ error: "Demo swapper account not found." });
        return;
      }
      if (row.isAdmin) {
        res.status(403).json({ error: "Admin accounts require passcode authentication." });
        return;
      }
      if (row.status === "suspended") {
        res.status(403).json({ error: "This account is currently suspended." });
        return;
      }
      const token = signSessionToken(row.id);
      res.json({ token, user: mapUserRow(row) });
    } catch (error) {
      console.error("Demo login failed:", error);
      res.status(500).json({ error: "Demo sign-in failed." });
    }
  });
  app.post("/api/auth/logout", (_req, res) => {
    res.json({ ok: true });
  });
  app.get("/api/auth/me", requireAuth, (req, res) => {
    res.json({ user: req.authUser });
  });
  app.patch("/api/profile", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const existing = await getUserRowById(authUser.id);
      if (!existing) {
        res.status(404).json({ error: "User not found." });
        return;
      }
      const name = typeof req.body?.name === "string" ? req.body.name.trim() : existing.name;
      const bio = typeof req.body?.bio === "string" ? req.body.bio.trim() : existing.bio;
      const neighborhood = typeof req.body?.neighborhood === "string" ? req.body.neighborhood.trim() : existing.neighborhood;
      const location = typeof req.body?.location === "string" ? req.body.location.trim() : existing.location;
      const avatarInput = typeof req.body?.avatar === "string" ? req.body.avatar.trim() : "";
      if (name.length < 2) {
        res.status(400).json({ error: "Display name must be at least 2 characters." });
        return;
      }
      if (avatarInput && !isSafeImageUrl(avatarInput)) {
        res.status(400).json({
          error: "Avatar must be a valid HTTP(S) URL or PNG/JPEG/WebP upload."
        });
        return;
      }
      const coords = resolveCoordsForNeighborhood(neighborhood);
      const updated = await updateUserProfile(authUser.id, {
        name,
        bio,
        neighborhood,
        location,
        lat: coords.lat,
        lng: coords.lng,
        avatar: avatarInput || void 0
      });
      res.json({ user: updated });
    } catch (error) {
      console.error("Profile update failed:", error);
      res.status(500).json({ error: "Failed to update profile." });
    }
  });
  app.post("/api/items", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const body = req.body ?? {};
      const title = String(body.title ?? "").trim();
      if (title.length < 3) {
        res.status(400).json({ error: "Garment title must be at least 3 characters." });
        return;
      }
      const rawImages = Array.isArray(body.images) ? body.images.map(String) : [];
      const safeImages = rawImages.filter(isSafeImageUrl);
      if (safeImages.length === 0) {
        res.status(400).json({
          error: "Please provide a valid garment image URL or PNG/JPEG/WebP photo."
        });
        return;
      }
      const originalPrice = Math.max(10, Math.min(5e3, Number(body.originalPrice) || 100));
      const valuation = calculateSwapValue({
        category: body.category || "Jackets & Coats",
        brand: String(body.brand || "Independent"),
        brandTier: body.brandTier || "Contemporary",
        condition: body.condition || "Like New",
        originalPrice,
        material: String(body.material || "")
      });
      const newItem = {
        id: generateUniqueId("item"),
        title,
        category: body.category || "Jackets & Coats",
        subcategory: String(body.subcategory ?? "").trim() || body.category || "Outerwear",
        brand: String(body.brand ?? "").trim() || "Independent",
        brandTier: body.brandTier || "Contemporary",
        size: String(body.size ?? "").trim() || "M",
        condition: body.condition || "Like New",
        color: String(body.color ?? "").trim() || "Neutral",
        material: String(body.material ?? "").trim() || "100% Cotton",
        originalPrice,
        estimatedValue: valuation.estimatedSwapValue,
        images: safeImages,
        description: String(body.description ?? "").trim() || "No additional description provided.",
        location: {
          city: authUser.location,
          neighborhood: authUser.neighborhood,
          lat: authUser.lat,
          lng: authUser.lng
        },
        exchangePreference: body.exchangePreference || "Both",
        status: "available",
        userId: authUser.id,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        tags: Array.isArray(body.tags) ? body.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean) : [],
        viewsCount: 1,
        savedCount: 0
      };
      const created = await createClothingItem(newItem);
      res.status(201).json({ item: created });
    } catch (error) {
      console.error("Create item failed:", error);
      res.status(500).json({ error: "Unable to publish garment listing." });
    }
  });
  app.patch("/api/items/:id", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const itemId = String(req.params.id);
      const item = await getItemById(itemId);
      if (!item) {
        res.status(404).json({ error: "Listing not found." });
        return;
      }
      if (item.userId !== authUser.id && !authUser.isAdmin) {
        res.status(403).json({ error: "You can only edit your own clothing listings." });
        return;
      }
      const body = req.body ?? {};
      if (typeof body.title === "string") {
        const trimmed = body.title.trim();
        if (trimmed.length < 3) {
          res.status(400).json({ error: "Title must be at least 3 characters." });
          return;
        }
        item.title = trimmed;
      }
      if (body.category) item.category = body.category;
      if (typeof body.subcategory === "string") {
        item.subcategory = body.subcategory.trim() || item.category;
      }
      if (typeof body.brand === "string") item.brand = body.brand.trim() || item.brand;
      if (body.brandTier) item.brandTier = body.brandTier;
      if (typeof body.size === "string") item.size = body.size.trim() || item.size;
      if (body.condition) item.condition = body.condition;
      if (typeof body.color === "string") item.color = body.color.trim() || item.color;
      if (typeof body.material === "string") item.material = body.material.trim() || item.material;
      if (typeof body.description === "string") item.description = body.description.trim();
      if (body.exchangePreference) item.exchangePreference = body.exchangePreference;
      if (Array.isArray(body.tags)) {
        item.tags = body.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean);
      }
      if (Array.isArray(body.images)) {
        const safeImages = body.images.map(String).filter(isSafeImageUrl);
        if (safeImages.length === 0) {
          res.status(400).json({ error: "At least one valid garment photo is required." });
          return;
        }
        item.images = safeImages;
      }
      if (typeof body.originalPrice === "number" || typeof body.originalPrice === "string") {
        const price = Math.max(
          10,
          Math.min(5e3, Number(body.originalPrice) || item.originalPrice)
        );
        item.originalPrice = price;
      }
      if (body.status === "available" || body.status === "pending_swap" || body.status === "swapped") {
        item.status = body.status;
      }
      const valuation = calculateSwapValue({
        category: item.category,
        brand: item.brand,
        brandTier: item.brandTier,
        condition: item.condition,
        originalPrice: item.originalPrice,
        material: item.material
      });
      item.estimatedValue = valuation.estimatedSwapValue;
      const updated = await updateClothingItem(item);
      res.json({ item: updated });
    } catch (error) {
      console.error("Update item failed:", error);
      res.status(500).json({ error: "Unable to update clothing listing." });
    }
  });
  app.delete("/api/items/:id", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const itemId = String(req.params.id);
      const item = await getItemById(itemId);
      if (!item) {
        res.status(404).json({ error: "Listing not found." });
        return;
      }
      if (item.userId !== authUser.id && !authUser.isAdmin) {
        res.status(403).json({ error: "You do not have permission to delete this listing." });
        return;
      }
      await deleteClothingItem(item.id);
      res.json({ ok: true, id: item.id });
    } catch (error) {
      console.error("Delete item failed:", error);
      res.status(500).json({ error: "Unable to delete listing." });
    }
  });
  app.post("/api/items/:id/view", async (req, res) => {
    try {
      await ensureSeeded();
      const item = await getItemById(String(req.params.id));
      if (!item) {
        res.status(404).json({ error: "Listing not found." });
        return;
      }
      const nextViews = item.viewsCount + 1;
      await incrementItemViews(item.id, nextViews);
      res.json({ viewsCount: nextViews });
    } catch (error) {
      console.error("Increment view failed:", error);
      res.status(500).json({ error: "Unable to record view." });
    }
  });
  app.post("/api/items/:id/save", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const item = await getItemById(String(req.params.id));
      if (!item) {
        res.status(404).json({ error: "Listing not found." });
        return;
      }
      const result = await toggleSavedItemForUser(authUser.id, item);
      res.json(result);
    } catch (error) {
      console.error("Toggle save failed:", error);
      res.status(500).json({ error: "Unable to update saved items." });
    }
  });
  app.post("/api/swaps", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const requestedItemId = String(req.body?.requestedItemId ?? "");
      const offeredItemIds = Array.isArray(req.body?.offeredItemIds) ? req.body.offeredItemIds.map(String) : [];
      const exchangeMethod = req.body?.exchangeMethod === "Courier Shipping" ? "Courier Shipping" : "Local Meetup";
      const meetupLocation = typeof req.body?.meetupLocation === "string" ? req.body.meetupLocation.trim() : void 0;
      const initialMessage = String(req.body?.initialMessage ?? "").trim() || "Hi! Would love to swap items.";
      const targetItem = await getItemById(requestedItemId);
      if (!targetItem) {
        res.status(404).json({ error: "Requested clothing item not found." });
        return;
      }
      if (targetItem.userId === authUser.id) {
        res.status(400).json({ error: "You cannot propose a swap for your own listing." });
        return;
      }
      if (targetItem.status === "swapped") {
        res.status(400).json({ error: "This garment has already been swapped." });
        return;
      }
      if (offeredItemIds.length === 0) {
        res.status(400).json({ error: "Select at least one garment from your wardrobe to offer." });
        return;
      }
      const allItems = await getAllItems();
      const offeredItems = allItems.filter(
        (i) => offeredItemIds.includes(i.id) && i.userId === authUser.id && i.status !== "swapped"
      );
      if (offeredItems.length !== offeredItemIds.length) {
        res.status(400).json({ error: "All offered items must belong to your active wardrobe." });
        return;
      }
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const newSwap = {
        id: generateUniqueId("swap"),
        requesterId: authUser.id,
        receiverId: targetItem.userId,
        requestedItemId: targetItem.id,
        offeredItemIds,
        status: "pending",
        exchangeMethod,
        meetupLocation,
        initialMessage,
        createdAt: now,
        updatedAt: now,
        agreementConfirmedByRequester: true,
        agreementConfirmedByReceiver: false
      };
      const initialChatMessage = {
        id: generateUniqueId("msg"),
        swapRequestId: newSwap.id,
        senderId: authUser.id,
        text: initialMessage,
        timestamp: now,
        type: "text"
      };
      const updatedItemIds = [targetItem.id, ...offeredItemIds];
      await createSwapAndMessage({
        swap: newSwap,
        message: initialChatMessage,
        itemIdsToLock: updatedItemIds
      });
      res.status(201).json({
        swap: newSwap,
        message: initialChatMessage,
        updatedItemIds
      });
    } catch (error) {
      console.error("Create swap failed:", error);
      res.status(500).json({ error: "Unable to submit swap request." });
    }
  });
  app.patch("/api/swaps/:id", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const swap = await getSwapById(String(req.params.id));
      if (!swap) {
        res.status(404).json({ error: "Swap request not found." });
        return;
      }
      const isParticipant = swap.requesterId === authUser.id || swap.receiverId === authUser.id;
      if (!isParticipant && !authUser.isAdmin) {
        res.status(403).json({ error: "You are not a participant in this swap." });
        return;
      }
      const action = String(req.body?.action ?? "");
      const now = (/* @__PURE__ */ new Date()).toISOString();
      let createdMessage = null;
      let markSwappedIds;
      let rewardUserIds;
      let shouldSyncIds;
      if (action === "confirm_agreement") {
        const isRequester = swap.requesterId === authUser.id;
        if (isRequester) swap.agreementConfirmedByRequester = true;
        else swap.agreementConfirmedByReceiver = true;
        const bothConfirmed = swap.agreementConfirmedByRequester && swap.agreementConfirmedByReceiver;
        swap.status = bothConfirmed ? "accepted" : "negotiating";
        swap.updatedAt = now;
        createdMessage = {
          id: generateUniqueId("msg"),
          swapRequestId: swap.id,
          senderId: authUser.id,
          text: `${authUser.name} officially confirmed agreement to swap terms!`,
          timestamp: now,
          type: "agreement_confirmed"
        };
      } else if (action === "book_courier") {
        const trackingNum = String(req.body?.trackingNum ?? "").trim();
        const provider = String(req.body?.provider ?? "").trim() || "USPS Eco-Ground";
        if (!trackingNum) {
          res.status(400).json({ error: "Tracking number is required." });
          return;
        }
        swap.status = "in_transit";
        swap.courierTracking = trackingNum;
        swap.courierProvider = provider;
        swap.updatedAt = now;
        createdMessage = {
          id: generateUniqueId("msg"),
          swapRequestId: swap.id,
          senderId: authUser.id,
          text: `Courier dispatch booked via ${provider}. Tracking reference: #${trackingNum}. Package on its way!`,
          timestamp: now,
          type: "shipping_booked",
          metadata: { trackingNum, provider }
        };
      } else if (action === "update_status") {
        const nextStatus = req.body?.status;
        const validStatuses = [
          "pending",
          "negotiating",
          "accepted",
          "in_transit",
          "completed",
          "declined",
          "cancelled"
        ];
        if (!validStatuses.includes(nextStatus)) {
          res.status(400).json({ error: "Invalid swap status." });
          return;
        }
        swap.status = nextStatus;
        swap.updatedAt = now;
        if (nextStatus === "accepted") {
          if (swap.receiverId === authUser.id) swap.agreementConfirmedByReceiver = true;
          if (swap.requesterId === authUser.id) swap.agreementConfirmedByRequester = true;
        }
        const involvedIds = [swap.requestedItemId, ...swap.offeredItemIds];
        if (nextStatus === "completed") {
          markSwappedIds = involvedIds;
          rewardUserIds = Array.from(/* @__PURE__ */ new Set([swap.requesterId, swap.receiverId]));
          createdMessage = {
            id: generateUniqueId("msg"),
            swapRequestId: swap.id,
            senderId: authUser.id,
            text: `${authUser.name} confirmed final delivery. Swap completed! +8.5 kg CO2 diverted.`,
            timestamp: now,
            type: "system"
          };
        } else if (nextStatus === "declined" || nextStatus === "cancelled") {
          shouldSyncIds = involvedIds;
          createdMessage = {
            id: generateUniqueId("msg"),
            swapRequestId: swap.id,
            senderId: authUser.id,
            text: `Swap ${nextStatus} by ${authUser.name}. Involved garments returned to available inventory.`,
            timestamp: now,
            type: "system"
          };
        }
      } else {
        res.status(400).json({ error: "Unknown swap action." });
        return;
      }
      await saveSwapUpdate({
        swap,
        message: createdMessage,
        markSwappedIds,
        rewardUserIds
      });
      if (shouldSyncIds) {
        await syncItemsAvailability(shouldSyncIds);
      }
      const [items, allUsers] = await Promise.all([getAllItems(), getAllUsers()]);
      res.json({
        swap,
        message: createdMessage,
        items,
        users: allUsers.map(sanitizePublicUser)
      });
    } catch (error) {
      console.error("Update swap failed:", error);
      res.status(500).json({ error: "Unable to update swap status." });
    }
  });
  app.patch("/api/swaps/:id/offer", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const swap = await getSwapById(String(req.params.id));
      if (!swap) {
        res.status(404).json({ error: "Swap request not found." });
        return;
      }
      if (swap.requesterId !== authUser.id) {
        res.status(403).json({ error: "Only the swap proposer can update the offered garments." });
        return;
      }
      if (swap.status !== "pending" && swap.status !== "negotiating") {
        res.status(400).json({
          error: "Offer items can only be revised during active negotiation."
        });
        return;
      }
      const offeredItemIds = Array.isArray(req.body?.offeredItemIds) ? req.body.offeredItemIds.map(String) : [];
      if (offeredItemIds.length === 0) {
        res.status(400).json({ error: "Select at least one garment to offer." });
        return;
      }
      const allItems = await getAllItems();
      const ownedOffered = allItems.filter(
        (i) => offeredItemIds.includes(i.id) && i.userId === authUser.id && i.status !== "swapped"
      );
      if (ownedOffered.length !== offeredItemIds.length) {
        res.status(400).json({
          error: "All offered garments must be active items in your wardrobe."
        });
        return;
      }
      const previousIds = [...swap.offeredItemIds];
      swap.offeredItemIds = offeredItemIds;
      swap.status = "negotiating";
      swap.agreementConfirmedByRequester = true;
      swap.agreementConfirmedByReceiver = false;
      swap.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      const totalValue = ownedOffered.reduce((sum, i) => sum + i.estimatedValue, 0);
      const titles = ownedOffered.map((i) => i.title).join(" + ");
      const updateMsg = {
        id: generateUniqueId("msg"),
        swapRequestId: swap.id,
        senderId: authUser.id,
        text: `${authUser.name} revised the offer to: ${titles} ($${totalValue} total barter credit).`,
        timestamp: swap.updatedAt,
        type: "offer_update",
        metadata: { offeredItemIds, totalValue }
      };
      await saveSwapUpdate({ swap, message: updateMsg });
      await syncItemsAvailability(Array.from(/* @__PURE__ */ new Set([...previousIds, ...offeredItemIds])));
      const updatedItems = await getAllItems();
      res.json({ swap, message: updateMsg, items: updatedItems });
    } catch (error) {
      console.error("Update offer failed:", error);
      res.status(500).json({ error: "Unable to update swap offer." });
    }
  });
  app.post("/api/swaps/:id/messages", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const swap = await getSwapById(String(req.params.id));
      if (!swap) {
        res.status(404).json({ error: "Swap conversation not found." });
        return;
      }
      if (swap.requesterId !== authUser.id && swap.receiverId !== authUser.id && !authUser.isAdmin) {
        res.status(403).json({ error: "Forbidden: Not a participant in this swap." });
        return;
      }
      const text = String(req.body?.text ?? "").trim();
      if (!text) {
        res.status(400).json({ error: "Message text cannot be empty." });
        return;
      }
      const allowedTypes = [
        "text",
        "system",
        "offer_update",
        "agreement_confirmed",
        "shipping_booked"
      ];
      const type = allowedTypes.includes(req.body?.type) ? req.body.type : "text";
      const newMsg = {
        id: generateUniqueId("msg"),
        swapRequestId: swap.id,
        senderId: authUser.id,
        text,
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        type,
        metadata: req.body?.metadata
      };
      await addChatMessage(newMsg);
      res.status(201).json({ message: newMsg });
    } catch (error) {
      console.error("Send message failed:", error);
      res.status(500).json({ error: "Unable to send message." });
    }
  });
  app.post("/api/disputes", requireAuth, async (req, res) => {
    try {
      const authUser = req.authUser;
      const swapRequestId = String(req.body?.swapRequestId ?? "");
      const swap = await getSwapById(swapRequestId);
      if (!swap) {
        res.status(404).json({ error: "Swap request not found." });
        return;
      }
      if (swap.requesterId !== authUser.id && swap.receiverId !== authUser.id) {
        res.status(403).json({ error: "Only swap participants can escalate a dispute." });
        return;
      }
      const description = String(req.body?.description ?? "").trim();
      if (description.length < 5) {
        res.status(400).json({ error: "Please include dispute details (min 5 characters)." });
        return;
      }
      const reportedUserId = swap.requesterId === authUser.id ? swap.receiverId : swap.requesterId;
      const newDispute = {
        id: generateUniqueId("disp"),
        swapRequestId: swap.id,
        reporterId: authUser.id,
        reportedUserId,
        reason: req.body?.reason || "Condition Mismatched",
        description,
        status: "open",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      await createDisputeRecord(newDispute);
      res.status(201).json({ dispute: newDispute });
    } catch (error) {
      console.error("Create dispute failed:", error);
      res.status(500).json({ error: "Unable to open dispute." });
    }
  });
  app.get("/api/admin/overview", requireAdmin, async (_req, res) => {
    try {
      const payload = await buildAdminAnalytics();
      res.json(payload);
    } catch (error) {
      console.error("Admin overview failed:", error);
      res.status(500).json({ error: "Unable to load admin analytics." });
    }
  });
  app.patch("/api/admin/users/:id", requireAdmin, async (req, res) => {
    try {
      const targetUserId = String(req.params.id);
      if (targetUserId === req.authUser?.id) {
        res.status(400).json({ error: "Cannot suspend your own active admin account." });
        return;
      }
      const updatedUser = await moderateUserRecord(targetUserId, {
        isVerified: typeof req.body?.isVerified === "boolean" ? req.body.isVerified : void 0,
        status: req.body?.status === "active" || req.body?.status === "suspended" ? req.body.status : void 0
      });
      if (!updatedUser) {
        res.status(404).json({ error: "User not found." });
        return;
      }
      const { analytics } = await buildAdminAnalytics();
      res.json({ user: updatedUser, analytics });
    } catch (error) {
      console.error("Admin user moderation failed:", error);
      res.status(500).json({ error: "Unable to update user status." });
    }
  });
  app.patch("/api/admin/disputes/:id", requireAdmin, async (req, res) => {
    try {
      const disputeId = String(req.params.id);
      const status = req.body?.status === "open" || req.body?.status === "investigating" || req.body?.status === "resolved" ? req.body.status : void 0;
      const resolution = typeof req.body?.resolution === "string" ? req.body.resolution.trim() : void 0;
      const adminNotes = typeof req.body?.adminNotes === "string" ? req.body.adminNotes.trim() : void 0;
      const updatedDispute = await updateDisputeRecord(disputeId, {
        status,
        resolution,
        adminNotes
      });
      if (!updatedDispute) {
        res.status(404).json({ error: "Dispute not found." });
        return;
      }
      const { analytics } = await buildAdminAnalytics();
      res.json({ dispute: updatedDispute, analytics });
    } catch (error) {
      console.error("Admin dispute update failed:", error);
      res.status(500).json({ error: "Unable to update dispute." });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    const distIndex = path.join(distPath, "index.html");
    if (fs.existsSync(distIndex)) {
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        if (req.path.startsWith("/api/")) {
          res.status(404).json({ error: "API route not found." });
          return;
        }
        res.sendFile(distIndex);
      });
    } else {
      app.get("/", (_req, res) => {
        res.json({ ok: true, service: "LoopWardrobe API" });
      });
    }
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LoopWardrobe server running at http://localhost:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start LoopWardrobe server:", err);
  process.exit(1);
});
