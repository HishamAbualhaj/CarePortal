import { adminAuth, adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { cookies } from "next/headers";
import { cache } from "react";
import { SESSION_COOKIE, type Role, type SessionUser } from "./shared";
export const verifySession = cache(async (cookie: string | undefined) => {
  if (!cookie) return null;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      adminAuth.verifySessionCookie(cookie, true),
      new Promise<never>((_, reject) => { timeout = setTimeout(() => reject(new ApiError("Session verification is temporarily unavailable. Please try again shortly.", 503)), 8000); }),
    ]);
  }
  catch (error) {
    const code = (error as { code?: string }).code;
    if (code?.startsWith("auth/") && code !== "auth/internal-error") return null;
    throw error;
  } finally { if (timeout) clearTimeout(timeout); }
});
export async function getSessionUser(): Promise<SessionUser | null> {
  const decoded = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!decoded) return null;
  const role: Role = decoded.role === "admin" || decoded.role === "doctor" ? decoded.role : "user";
  const doc = await adminDB.collection(role === "doctor" ? "doctors" : "users").doc(decoded.uid).get();
  const profile = doc.data() || {};
  return {
    uid: decoded.uid, role, name: profile.name || decoded.name || "", email: decoded.email || "", emailVerified: decoded.email_verified === true,
    ...Object.fromEntries(["image_url", "mobile", "address", "date", "gender", "status"].filter(key => ["string", "boolean"].includes(typeof profile[key])).map(key => [key, profile[key]])),
  };
}
