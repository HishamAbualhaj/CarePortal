import { ApiError } from "./api-error";
export interface ApiResponse<T = string | Record<string, any>> {
  status: boolean;
  msg: T;
  errors?: Record<string, string>;
  redirectTo?: string;
  id?: string;
}
export default async function apiRequest<T = string | Record<string, any>>(
  url: string,
  method = "GET",
  data?: Record<string, any>,
): Promise<ApiResponse<T>> {
  let response: Response;
  method = method.toUpperCase();
  if (["GET", "HEAD"].includes(method) && data) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null && value !== "")
        query.set(key, String(value));
    }
    const search = query.toString();
    if (search) url += (url.includes("?") ? "&" : "?") + search;
  }
  try {
    response = await fetch(url, {
      method,
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(20_000),
      ...(!["GET", "HEAD"].includes(method) && data !== undefined
        ? { body: JSON.stringify(data) }
        : {}),
    });
  } catch {
    throw new ApiError(
      "Could not connect. Check your connection and try again.",
      0,
    );
  }
  let result: ApiResponse<T>;
  try {
    result = await response.json();
  } catch {
    throw new ApiError(
      "The server returned an unexpected response. Please try again.",
      response.status,
    );
  }
  if (!response.ok || result.status !== true)
    throw new ApiError(
      typeof result.msg === "string"
        ? result.msg
        : "The request could not be completed.",
      response.status,
      result.errors,
    );
  return result;
}
