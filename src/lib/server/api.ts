import { ApiError, errorMessage } from "@/lib/api-error";
import { verifySession } from "@/lib/auth/server";
import { SESSION_COOKIE, type Role } from "@/lib/auth/shared";
import { fieldErrors } from "@/lib/validation/schemas";
import type { DecodedIdToken } from "firebase-admin/auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
export type RouteParams = Record<string, string>;
type RouteContext = { params: Promise<RouteParams> };
export function success<T>(msg: T, status = 200, resource?: { id: string; location: string }) {
  return NextResponse.json(
    { status: true, msg, ...(resource ? { id: resource.id } : {}) },
    { status, headers: { "Cache-Control": "no-store", ...(resource ? { Location: resource.location } : {}) } },
  );
}
export function assertSameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (
    req.headers.get("sec-fetch-site") === "cross-site" ||
    (origin && origin !== req.nextUrl.origin)
  )
    throw new ApiError("This request is not allowed.", 403);
}
export function apiRoute(
  handler: (req: NextRequest, user: DecodedIdToken, params: RouteParams) => Promise<Response>,
  options: { auth?: boolean | "optional"; roles?: Role[] } = { auth: true },
) {
  function route(req: NextRequest): Promise<Response>;
  function route(req: NextRequest, context: RouteContext): Promise<Response>;
  async function route(req: NextRequest, context?: RouteContext): Promise<Response> {
    try {
      if (!["GET", "HEAD"].includes(req.method)) assertSameOrigin(req);
      const user = options.auth === false ? null : await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
      if (options.auth !== false && options.auth !== "optional" && !user)
        throw new ApiError(
          "Your session has expired. Please sign in again.",
          401,
        );
      const role =
        user?.role === "admin" || user?.role === "doctor" ? user.role : "user";
      if (options.roles && !options.roles.includes(role))
        throw new ApiError(
          "You do not have permission to perform this action.",
          403,
        );
      return await handler(req, user as DecodedIdToken, context ? await context.params : {});
    } catch (error) {
      if (error instanceof z.ZodError)
        return NextResponse.json(
          {
            status: false,
            msg: "Please check the highlighted fields.",
            errors: fieldErrors(error),
          },
          { status: 422 },
        );
      if (error instanceof SyntaxError)
        return NextResponse.json(
          { status: false, msg: "Invalid JSON request." },
          { status: 400 },
        );
      const code = (error as { code?: string })?.code;
      const status =
        error instanceof ApiError
          ? error.status
          : code?.startsWith("auth/")
            ? 400
            : code === "5"
              ? 404
              : 500;
      if (status === 500)
        console.error("API request failed", {
          path: req.nextUrl.pathname,
          code,
        });
      return NextResponse.json(
        {
          status: false,
          msg: errorMessage(error),
          ...(error instanceof ApiError && Object.keys(error.fields).length
            ? { errors: error.fields }
            : {}),
        },
        { status },
      );
    }
  }
  return route;
}
// GET filters come from the URL. Route IDs always override browser-supplied IDs.
export async function requestInput(req: NextRequest, params: RouteParams = {}): Promise<Record<string, any>> {
  const values = ["GET", "HEAD"].includes(req.method)
    ? Object.fromEntries(req.nextUrl.searchParams)
    : req.body === null ? {} : await body(req);
  return { ...values, ...params };
}
export async function body(req: NextRequest): Promise<Record<string, any>> {
  const value = await req.json();
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new ApiError("Expected a JSON object.", 400);
  return value;
}
