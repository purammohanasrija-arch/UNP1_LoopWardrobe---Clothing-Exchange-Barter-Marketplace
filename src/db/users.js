import { eq } from "drizzle-orm";
import { db } from "./index.js";
import { users } from "./schema.js";
function mapUserRow(row) {
  return {
    id: row.id,
    name: row.name,
    username: row.username,
    email: row.email,
    avatar: row.avatar,
    bio: row.bio,
    location: row.location,
    neighborhood: row.neighborhood,
    lat: row.lat,
    lng: row.lng,
    rating: row.rating,
    totalSwaps: row.totalSwaps,
    memberSince: row.memberSince,
    responseTime: row.responseTime,
    badges: row.badges ?? [],
    isAdmin: row.isAdmin,
    isVerified: row.isVerified,
    status: row.status,
    ecoImpact: row.ecoImpact
  };
}
async function getUserRowById(id) {
  try {
    const rows = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getUserByEmail(email) {
  try {
    const rows = await db.select().from(users).where(eq(users.email, email.trim().toLowerCase())).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getAdminUser() {
  try {
    const rows = await db.select().from(users).where(eq(users.isAdmin, true)).limit(1);
    return rows[0] ? mapUserRow(rows[0]) : null;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
async function getOrCreateFirebaseUser(params) {
  const { uid, email, name, avatar } = params;
  const cleanEmail = email.trim().toLowerCase();
  const displayName = name && name.trim() || cleanEmail.split("@")[0] || "Swapper";
  const cleanHandle = displayName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 12);
  const uidSuffix = uid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toLowerCase() || "member";
  const defaultAvatar = avatar && avatar.trim() ? avatar.trim() : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80";
  try {
    const result = await db.insert(users).values({
      id: uid,
      uid,
      name: displayName,
      username: `@${cleanHandle || "swapper"}_${uidSuffix}`,
      email: cleanEmail,
      avatar: defaultAvatar,
      bio: "Verified community swapper on LoopWardrobe.",
      location: "Brooklyn, NY",
      neighborhood: "Williamsburg",
      lat: 40.7178,
      lng: -73.9576,
      rating: 5,
      totalSwaps: 0,
      memberSince: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      responseTime: "< 1 hour",
      badges: ["Verified Swapper", "Eco Starter"],
      isAdmin: false,
      isVerified: true,
      status: "active",
      ecoImpact: {
        co2SavedKg: 0,
        waterSavedLiters: 0,
        itemsCirculated: 0
      }
    }).onConflictDoUpdate({
      target: users.uid,
      set: {
        email: cleanEmail
      }
    }).returning();
    return mapUserRow(result[0]);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
export {
  getAdminUser,
  getOrCreateFirebaseUser,
  getUserByEmail,
  getUserRowById,
  mapUserRow
};
