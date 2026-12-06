import { verifySession } from "@/lib/auth/server";
import {
	SESSION_COOKIE,
	canVisit,
	roleHome,
	safeRedirect,
	type Role,
} from "@/lib/auth/shared";
import { NextRequest, NextResponse } from "next/server";
export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  let user;
  try {
    user = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  } catch {
    return new NextResponse(
      "Sign-in is temporarily unavailable. Please try again shortly.",
      { status: 503 },
    );
  }
  const protectedPath =
    path === "/profile" || path === "/appointment" || path.startsWith("/admin");
  if (!user && protectedPath) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", path + req.nextUrl.search);
    const response = NextResponse.redirect(url);
    response.cookies.delete(SESSION_COOKIE);
    response.cookies.delete("token");
    return response;
  }
  if (!user) return NextResponse.next();
  const role: Role =
    user.role === "admin" || user.role === "doctor" ? user.role : "user";
  if (path === "/login" || path === "/register")
    return NextResponse.redirect(
      new URL(
        safeRedirect(req.nextUrl.searchParams.get("next"), role),
        req.url,
      ),
    );
  if (path === "/admin" || !canVisit(path, role))
    return NextResponse.redirect(new URL(roleHome(role), req.url));
  return NextResponse.next();
}
export const config = {
  matcher: ["/admin/:path*", "/profile", "/appointment", "/login", "/register"],
};
