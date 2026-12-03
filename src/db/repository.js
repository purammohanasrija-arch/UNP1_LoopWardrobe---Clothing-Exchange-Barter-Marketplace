import crypto from "node:crypto";
import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "./index.js";
import {
  appSettings,
  chatMessages,
  clothingItems,
  disputes,
  savedItems,
  swapRequests,
  users
} from "./schema.js";
import { mapUserRow } from "./users.js";
import {
  SEED_DISPUTES,
  SEED_ITEMS,
  SEED_MESSAGES,
  SEED_SWAPS,
  SEED_USERS
} from "../data/seedData.js";
function mapItemRow(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    subcategory: row.subcategory,
    brand: row.brand,
    brandTier: row.brandTier,
    size: row.size,
    condition: row.condition,
    color: row.color,
    material: row.material,
    originalPrice: row.originalPrice,
    estimatedValue: row.estimatedValue,
    images: row.images ?? [],
    description: row.description,
    location: {
      city: row.city,
      neighborhood: row.neighborhood,
      lat: row.lat,
      lng: row.lng
    },
    exchangePreference: row.exchangePreference,
    status: row.status,
    userId: row.userId,
    createdAt: row.createdAt,
    tags: row.tags ?? [],
    viewsCount: row.viewsCount,
    savedCount: row.savedCount
  };
}
function mapSwapRow(row) {
  return {
    id: row.id,
    requesterId: row.requesterId,
    receiverId: row.receiverId,
    requestedItemId: row.requestedItemId,
    offeredItemIds: row.offeredItemIds ?? [],
    status: row.status,
    exchangeMethod: row.exchangeMethod,
    meetupLocation: row.meetupLocation ?? void 0,
    courierTracking: row.courierTracking ?? void 0,
    courierProvider: row.courierProvider ?? void 0,
    initialMessage: row.initialMessage,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    agreementConfirmedByRequester: row.agreementConfirmedByRequester,
    agreementConfirmedByReceiver: row.agreementConfirmedByReceiver,
    disputeId: row.disputeId ?? void 0
  };
}
function mapMessageRow(row) {
  return {
    id: row.id,
    swapRequestId: row.swapRequestId,
    senderId: row.senderId,
    text: row.text,
    timestamp: row.timestamp,
    type: row.type,
    metadata: row.metadata ?? void 0
  };
}
function mapDisputeRow(row) {
  return {
    id: row.id,
    swapRequestId: row.swapRequestId,
    reporterId: row.reporterId,
    reportedUserId: row.reportedUserId,
    reason: row.reason,
    description: row.description,
    status: row.status,
    adminNotes: row.adminNotes ?? void 0,
    resolution: row.resolution ?? void 0,
    createdAt: row.createdAt
  };
}
let seedPromise = null;
async function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        const marker = await db.select({ key: appSettings.key }).from(appSettings).where(eq(appSettings.key, "seeded_v1")).limit(1);
        if (marker.length > 0) {
          return;
        }
        await db.insert(users).values(
          SEED_USERS.map((u) => ({
            id: u.id,
            uid: u.id,
            name: u.name,
            username: u.username,
            email: u.email,
            avatar: u.avatar,
            bio: u.bio,
            location: u.location,
            neighborhood: u.neighborhood,
            lat: u.lat,
            lng: u.lng,
            rating: u.rating,
            totalSwaps: u.totalSwaps,
            memberSince: u.memberSince,
            responseTime: u.responseTime,
            badges: u.badges,
            isAdmin: Boolean(u.isAdmin),
            isVerified: u.isVerified ?? true,
            status: u.status ?? "active",
            ecoImpact: u.ecoImpact,
            passwordHash: null
          }))
        ).onConflictDoNothing();
        await db.insert(clothingItems).values(
          SEED_ITEMS.map((item) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            subcategory: item.subcategory,
            brand: item.brand,
            brandTier: item.brandTier,
            size: item.size,
            condition: item.condition,
            color: item.color,
            material: item.material,
            originalPrice: item.originalPrice,
            estimatedValue: item.estimatedValue,
            images: item.images,
            description: item.description,
            city: item.location.city,
            neighborhood: item.location.neighborhood,
            lat: item.location.lat,
            lng: item.location.lng,
            exchangePreference: item.exchangePreference,
            status: item.status,
            userId: item.userId,
            createdAt: item.createdAt,
            tags: item.tags,
            viewsCount: item.viewsCount,
            savedCount: item.savedCount
          }))
        ).onConflictDoNothing();
        await db.insert(swapRequests).values(
          SEED_SWAPS.map((s) => ({
            id: s.id,
            requesterId: s.requesterId,
            receiverId: s.receiverId,
            requestedItemId: s.requestedItemId,
            offeredItemIds: s.offeredItemIds,
            status: s.status,
            exchangeMethod: s.exchangeMethod,
            meetupLocation: s.meetupLocation ?? null,
            courierTracking: s.courierTracking ?? null,
            courierProvider: s.courierProvider ?? null,
            initialMessage: s.initialMessage,
            createdAt: s.createdAt,
            updatedAt: s.updatedAt,
            agreementConfirmedByRequester: s.agreementConfirmedByRequester,
            agreementConfirmedByReceiver: s.agreementConfirmedByReceiver,
            disputeId: s.disputeId ?? null
          }))
        ).onConflictDoNothing();
        await db.insert(chatMessages).values(
          SEED_MESSAGES.map((m) => ({
            id: m.id,
            swapRequestId: m.swapRequestId,
            senderId: m.senderId,
            text: m.text,
            timestamp: m.timestamp,
            type: m.type,
            metadata: m.metadata ?? null
          }))
        ).onConflictDoNothing();
        await db.insert(disputes).values(
          SEED_DISPUTES.map((d) => ({
            id: d.id,
            swapRequestId: d.swapRequestId,
            reporterId: d.reporterId,
            reportedUserId: d.reportedUserId,
            reason: d.reason,
            description: d.description,
            status: d.status,
            adminNotes: d.adminNotes ?? null,
            resolution: d.resolution ?? null,
            createdAt: d.createdAt
          }))
        ).onConflictDoNothing();
        await db.insert(savedItems).values([
          { userId: "user-1", itemId: "item-1" },
          { userId: "user-1", itemId: "item-4" }
        ]).onConflictDoNothing();
        await db.insert(appSettings).values({ key: "seeded_v1", value: "true" }).onConflictDoNothing();
      } catch (error) {
        seedPromise = null;
        console.error("Database seed failed:", error);
        throw new Error("Database query failed. Please try again later.", { cause: error });
      }
    })();
  }
  return seedPromise;
}
async function getAllUsers() {
  try {
    const rows = await db.select().from(users).orderBy(desc(users.createdAt));
    return rows.map(mapUserRow);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAllItems() {
  try {
    const rows = await db.select().from(clothingItems).orderBy(desc(clothingItems.createdAt));
    return rows.map(mapItemRow);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getItemById(id) {
  try {
    const rows = await db.select().from(clothingItems).where(eq(clothingItems.id, id)).limit(1);
    return rows[0] ? mapItemRow(rows[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAllSwaps() {
  try {
    const rows = await db.select().from(swapRequests).orderBy(desc(swapRequests.updatedAt));
    return rows.map(mapSwapRow);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getSwapById(id) {
  try {
    const rows = await db.select().from(swapRequests).where(eq(swapRequests.id, id)).limit(1);
    return rows[0] ? mapSwapRow(rows[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAllMessages() {
  try {
    const rows = await db.select().from(chatMessages);
    return rows.map(mapMessageRow);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAllDisputes() {
  try {
    const rows = await db.select().from(disputes).orderBy(desc(disputes.createdAt));
    return rows.map(mapDisputeRow);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getSavedItemIdsForUser(userId) {
  try {
    const rows = await db.select({ itemId: savedItems.itemId }).from(savedItems).where(eq(savedItems.userId, userId));
    return rows.map((r) => r.itemId);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAppSetting(key) {
  try {
    const rows = await db.select({ value: appSettings.value }).from(appSettings).where(eq(appSettings.key, key)).limit(1);
    return rows[0]?.value ?? null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function setAppSetting(key, value) {
  try {
    await db.insert(appSettings).values({ key, value }).onConflictDoUpdate({
      target: appSettings.key,
      set: { value, updatedAt: /* @__PURE__ */ new Date() }
    });
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function createLocalUser(params) {
  try {
    const result = await db.insert(users).values({
      id: params.id,
      uid: params.id,
      name: params.name,
      username: params.username,
      email: params.email.toLowerCase(),
      avatar: params.avatar,
      bio: params.bio,
      location: params.location,
      neighborhood: params.neighborhood,
      lat: params.lat,
      lng: params.lng,
      rating: params.rating,
      totalSwaps: params.totalSwaps,
      memberSince: params.memberSince,
      responseTime: params.responseTime,
      badges: params.badges,
      isAdmin: Boolean(params.isAdmin),
      isVerified: Boolean(params.isVerified),
      status: params.status ?? "active",
      ecoImpact: params.ecoImpact,
      passwordHash: params.passwordHash
    }).returning();
    return mapUserRow(result[0]);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function updateUserProfile(userId, updates) {
  try {
    const setValues = {
      name: updates.name,
      bio: updates.bio,
      neighborhood: updates.neighborhood,
      location: updates.location,
      lat: updates.lat,
      lng: updates.lng
    };
    if (updates.avatar) {
      setValues.avatar = updates.avatar;
    }
    const result = await db.update(users).set(setValues).where(eq(users.id, userId)).returning();
    return result[0] ? mapUserRow(result[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function createClothingItem(item) {
  try {
    const result = await db.insert(clothingItems).values({
      id: item.id,
      title: item.title,
      category: item.category,
      subcategory: item.subcategory,
      brand: item.brand,
      brandTier: item.brandTier,
      size: item.size,
      condition: item.condition,
      color: item.color,
      material: item.material,
      originalPrice: item.originalPrice,
      estimatedValue: item.estimatedValue,
      images: item.images,
      description: item.description,
      city: item.location.city,
      neighborhood: item.location.neighborhood,
      lat: item.location.lat,
      lng: item.location.lng,
      exchangePreference: item.exchangePreference,
      status: item.status,
      userId: item.userId,
      createdAt: item.createdAt,
      tags: item.tags,
      viewsCount: item.viewsCount,
      savedCount: item.savedCount
    }).returning();
    return mapItemRow(result[0]);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function updateClothingItem(item) {
  try {
    const result = await db.update(clothingItems).set({
      title: item.title,
      category: item.category,
      subcategory: item.subcategory,
      brand: item.brand,
      brandTier: item.brandTier,
      size: item.size,
      condition: item.condition,
      color: item.color,
      material: item.material,
      originalPrice: item.originalPrice,
      estimatedValue: item.estimatedValue,
      images: item.images,
      description: item.description,
      exchangePreference: item.exchangePreference,
      status: item.status,
      tags: item.tags
    }).where(eq(clothingItems.id, item.id)).returning();
    return mapItemRow(result[0]);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function deleteClothingItem(id) {
  try {
    await db.delete(clothingItems).where(eq(clothingItems.id, id));
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function incrementItemViews(id, nextViewsCount) {
  try {
    await db.update(clothingItems).set({ viewsCount: nextViewsCount }).where(eq(clothingItems.id, id));
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function toggleSavedItemForUser(userId, item) {
  try {
    const existing = await db.select().from(savedItems).where(and(eq(savedItems.userId, userId), eq(savedItems.itemId, item.id))).limit(1);
    const alreadySaved = existing.length > 0;
    const nextSavedCount = Math.max(0, item.savedCount + (alreadySaved ? -1 : 1));
    if (alreadySaved) {
      await db.delete(savedItems).where(and(eq(savedItems.userId, userId), eq(savedItems.itemId, item.id)));
    } else {
      await db.insert(savedItems).values({ userId, itemId: item.id }).onConflictDoNothing();
    }
    await db.update(clothingItems).set({ savedCount: nextSavedCount }).where(eq(clothingItems.id, item.id));
    const updatedIds = await getSavedItemIdsForUser(userId);
    return { savedItemIds: updatedIds, savedCount: nextSavedCount };
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function syncItemsAvailability(itemIds) {
  if (itemIds.length === 0) return;
  try {
    const activeStatuses = /* @__PURE__ */ new Set([
      "pending",
      "negotiating",
      "accepted",
      "in_transit"
    ]);
    const allSwaps = await db.select().from(swapRequests);
    const targetItems = await db.select().from(clothingItems).where(inArray(clothingItems.id, itemIds));
    for (const item of targetItems) {
      if (item.status === "swapped") continue;
      const locked = allSwaps.some(
        (s) => activeStatuses.has(s.status) && (s.requestedItemId === item.id || (s.offeredItemIds ?? []).includes(item.id))
      );
      const nextStatus = locked ? "pending_swap" : "available";
      if (item.status !== nextStatus) {
        await db.update(clothingItems).set({ status: nextStatus }).where(eq(clothingItems.id, item.id));
      }
    }
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function createSwapAndMessage(params) {
  try {
    await db.insert(swapRequests).values({
      id: params.swap.id,
      requesterId: params.swap.requesterId,
      receiverId: params.swap.receiverId,
      requestedItemId: params.swap.requestedItemId,
      offeredItemIds: params.swap.offeredItemIds,
      status: params.swap.status,
      exchangeMethod: params.swap.exchangeMethod,
      meetupLocation: params.swap.meetupLocation ?? null,
      courierTracking: params.swap.courierTracking ?? null,
      courierProvider: params.swap.courierProvider ?? null,
      initialMessage: params.swap.initialMessage,
      createdAt: params.swap.createdAt,
      updatedAt: params.swap.updatedAt,
      agreementConfirmedByRequester: params.swap.agreementConfirmedByRequester,
      agreementConfirmedByReceiver: params.swap.agreementConfirmedByReceiver,
      disputeId: params.swap.disputeId ?? null
    });
    await db.insert(chatMessages).values({
      id: params.message.id,
      swapRequestId: params.message.swapRequestId,
      senderId: params.message.senderId,
      text: params.message.text,
      timestamp: params.message.timestamp,
      type: params.message.type,
      metadata: params.message.metadata ?? null
    });
    if (params.itemIdsToLock.length > 0) {
      await db.update(clothingItems).set({ status: "pending_swap" }).where(inArray(clothingItems.id, params.itemIdsToLock));
    }
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function saveSwapUpdate(params) {
  try {
    await db.update(swapRequests).set({
      offeredItemIds: params.swap.offeredItemIds,
      status: params.swap.status,
      meetupLocation: params.swap.meetupLocation ?? null,
      courierTracking: params.swap.courierTracking ?? null,
      courierProvider: params.swap.courierProvider ?? null,
      updatedAt: params.swap.updatedAt,
      agreementConfirmedByRequester: params.swap.agreementConfirmedByRequester,
      agreementConfirmedByReceiver: params.swap.agreementConfirmedByReceiver,
      disputeId: params.swap.disputeId ?? null
    }).where(eq(swapRequests.id, params.swap.id));
    if (params.message) {
      await db.insert(chatMessages).values({
        id: params.message.id,
        swapRequestId: params.message.swapRequestId,
        senderId: params.message.senderId,
        text: params.message.text,
        timestamp: params.message.timestamp,
        type: params.message.type,
        metadata: params.message.metadata ?? null
      });
    }
    if (params.markSwappedIds && params.markSwappedIds.length > 0) {
      await db.update(clothingItems).set({ status: "swapped" }).where(inArray(clothingItems.id, params.markSwappedIds));
    }
    if (params.rewardUserIds && params.rewardUserIds.length > 0) {
      const targetUsers = await db.select().from(users).where(inArray(users.id, params.rewardUserIds));
      for (const u of targetUsers) {
        await db.update(users).set({
          totalSwaps: u.totalSwaps + 1,
          ecoImpact: {
            co2SavedKg: Number((u.ecoImpact.co2SavedKg + 8.5).toFixed(1)),
            waterSavedLiters: u.ecoImpact.waterSavedLiters + 2700,
            itemsCirculated: u.ecoImpact.itemsCirculated + 1
          }
        }).where(eq(users.id, u.id));
      }
    }
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function addChatMessage(message) {
  try {
    await db.insert(chatMessages).values({
      id: message.id,
      swapRequestId: message.swapRequestId,
      senderId: message.senderId,
      text: message.text,
      timestamp: message.timestamp,
      type: message.type,
      metadata: message.metadata ?? null
    });
    await db.update(swapRequests).set({ updatedAt: message.timestamp }).where(eq(swapRequests.id, message.swapRequestId));
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function createDisputeRecord(dispute) {
  try {
    await db.insert(disputes).values({
      id: dispute.id,
      swapRequestId: dispute.swapRequestId,
      reporterId: dispute.reporterId,
      reportedUserId: dispute.reportedUserId,
      reason: dispute.reason,
      description: dispute.description,
      status: dispute.status,
      adminNotes: dispute.adminNotes ?? null,
      resolution: dispute.resolution ?? null,
      createdAt: dispute.createdAt
    });
    await db.update(swapRequests).set({ disputeId: dispute.id }).where(eq(swapRequests.id, dispute.swapRequestId));
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function moderateUserRecord(userId, updates) {
  try {
    const setValues = {};
    if (typeof updates.isVerified === "boolean") {
      setValues.isVerified = updates.isVerified;
    }
    if (updates.status === "active" || updates.status === "suspended") {
      setValues.status = updates.status;
    }
    if (Object.keys(setValues).length === 0) {
      const existing = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      return existing[0] ? mapUserRow(existing[0]) : null;
    }
    const result = await db.update(users).set(setValues).where(eq(users.id, userId)).returning();
    return result[0] ? mapUserRow(result[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function updateDisputeRecord(disputeId, updates) {
  try {
    const setValues = {};
    if (updates.status) setValues.status = updates.status;
    if (typeof updates.resolution === "string") setValues.resolution = updates.resolution;
    if (typeof updates.adminNotes === "string") setValues.adminNotes = updates.adminNotes;
    if (Object.keys(setValues).length === 0) {
      const existing = await db.select().from(disputes).where(eq(disputes.id, disputeId)).limit(1);
      return existing[0] ? mapDisputeRow(existing[0]) : null;
    }
    const result = await db.update(disputes).set(setValues).where(eq(disputes.id, disputeId)).returning();
    return result[0] ? mapDisputeRow(result[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
function generateUniqueId(prefix) {
  return `${prefix}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
}
export {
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
  mapDisputeRow,
  mapItemRow,
  mapMessageRow,
  mapSwapRow,
  moderateUserRecord,
  saveSwapUpdate,
  setAppSetting,
  syncItemsAvailability,
  toggleSavedItemForUser,
  updateClothingItem,
  updateDisputeRecord,
  updateUserProfile
};
