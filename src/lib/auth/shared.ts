export type Role = "user" | "doctor" | "admin";
export interface SessionUser {
  uid: string;
  name: string;
  email: string;
  role: Role;
  emailVerified: boolean;
  image_url?: string;
  mobile?: string;
  address?: string;
  date?: string;
  gender?: string;
  status?: string | boolean;
}
export const SESSION_COOKIE = "careportal-session";
export const SESSION_SECONDS = 60 * 60 * 24 * 5;
export function roleHome(role: Role): string {
  return role === "admin"
    ? "/admin/users"
    : role === "doctor"
      ? "/admin/appointments"
      : "/profile";
}
export function canVisit(path: string, role: Role): boolean {
  if (!path.startsWith("/admin")) return true;
  if (role === "admin") return true;
  return (
    role === "doctor" &&
    ["/admin/appointments", "/admin/messages", "/admin/news"].some(
      (p) => path === p || path.startsWith(p + "/"),
    )
  );
}
export function safeRedirect(value: unknown, role: Role): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\x00-\x20]/.test(value)
  )
    return roleHome(role);
  const path = value.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  if (
    ["/login", "/register", "/logout", "/verifycode"].includes(path) ||
    path.startsWith("/api") ||
    !canVisit(path, role)
  )
    return roleHome(role);
  return value;
}
