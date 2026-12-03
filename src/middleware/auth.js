import crypto from "node:crypto";
import { adminAuth } from "../lib/firebase-admin.js";
import { getOrCreateFirebaseUser, getUserRowById, mapUserRow } from "../db/users.js";
import { ensureSeeded } from "../db/repository.js";
const SESSION_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16 ? process.env.SESSION_SECRET : crypto.randomBytes(32).toString("hex");
function signSessionToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({
      uid: userId,
      iat: Date.now(),
      exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
    })
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function verifySessionToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (!parsed.uid || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    return parsed.uid;
  } catch {
    return null;
  }
}
async function resolveUserFromHeader(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return void 0;
  const token = authHeader.slice(7).trim();
  if (!token) return void 0;
  await ensureSeeded();
  if (token.split(".").length === 3) {
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      const user = await getOrCreateFirebaseUser({
        uid: decoded.uid,
        email: decoded.email ?? "",
        name: typeof decoded.name === "string" ? decoded.name : void 0,
        avatar: typeof decoded.picture === "string" ? decoded.picture : void 0
      });
      if (user.status === "suspended") return void 0;
      return user;
    } catch {
      return void 0;
    }
  }
  const userId = verifySessionToken(token);
  if (!userId) return void 0;
  const row = await getUserRowById(userId);
  if (!row || row.status === "suspended") return void 0;
  return mapUserRow(row);
}
const requireAuth = async (req, res, next) => {
  try {
    const user = await resolveUserFromHeader(req);
    if (!user) {
      res.status(401).json({ error: "Authentication required. Please sign in." });
      return;
    }
    req.authUser = user;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(500).json({ error: "Authentication service failed. Please try again later." });
  }
};
const requireAdmin = async (req, res, next) => {
  try {
    const user = await resolveUserFromHeader(req);
    if (!user) {
      res.status(401).json({ error: "Admin authentication required." });
      return;
    }
    if (!user.isAdmin) {
      res.status(403).json({ error: "Forbidden: Admin moderator privileges required." });
      return;
    }
    req.authUser = user;
    next();
  } catch (error) {
    console.error("Admin authentication error:", error);
    res.status(500).json({ error: "Authentication service failed. Please try again later." });
  }
};
export {
  requireAdmin,
  requireAuth,
  resolveUserFromHeader,
  signSessionToken,
  verifySessionToken
};
