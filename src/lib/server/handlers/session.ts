import { adminAuth, adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { getSessionUser } from "@/lib/auth/server";
import {
  SESSION_COOKIE,
  SESSION_SECONDS,
  safeRedirect,
  type Role,
} from "@/lib/auth/shared";
import { apiRoute, body, success } from "@/lib/server/api";
import { NextResponse } from "next/server";
import { z } from "zod";
export const GET = apiRoute(async () => success(await getSessionUser()), {
  auth: false,
});
export const POST = apiRoute(
  async (req) => {
    const input = z
      .object({ token: z.string().min(1), next: z.string().optional() })
      .parse(await body(req));
    let decoded;
    try {
      decoded = await adminAuth.verifyIdToken(input.token, true);
    } catch {
      throw new ApiError("Your sign-in expired. Please sign in again.", 401);
    }
    if (Date.now() / 1000 - decoded.auth_time > 300)
      throw new ApiError("Please sign in again to start a new session.", 401);
    const role: Role =
      decoded.role === "admin" || decoded.role === "doctor"
        ? decoded.role
        : "user";
    const ref = adminDB
      .collection(role === "doctor" ? "doctors" : "users")
      .doc(decoded.uid);
    const profile = await ref.get();
    if (!profile.exists)
      await ref.set({
        name: decoded.name || "",
        email: decoded.email || "",
        role,
        id: decoded.uid,
      });
    const cookie = await adminAuth.createSessionCookie(input.token, {
      expiresIn: SESSION_SECONDS * 1000,
    });
    const response = NextResponse.json(
      {
        status: true,
        msg: "Signed in successfully.",
        redirectTo: safeRedirect(input.next, role),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(SESSION_COOKIE, cookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_SECONDS,
    });
    response.cookies.delete("token");
    return response;
  },
  { auth: false },
);
export const DELETE = apiRoute(
  async () => {
    const response = success("Signed out successfully.");
    response.cookies.delete(SESSION_COOKIE);
    response.cookies.delete("token");
    return response;
  },
  { auth: false },
);
