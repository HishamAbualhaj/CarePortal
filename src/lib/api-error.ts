export class ApiError extends Error {
  constructor(
    message: string,
    public status = 500,
    public fields: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  const code = (error as { code?: string })?.code;
  const messages: Record<string, string> = {
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/invalid-login-credentials": "Email or password is incorrect.",
    "auth/user-not-found": "Email or password is incorrect.",
    "auth/wrong-password": "Email or password is incorrect.",
    "auth/email-already-in-use": "This email address is already registered.",
    "auth/email-already-exists": "This email address is already registered.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Use at least 6 characters for your password.",
    "auth/too-many-requests":
      "Too many attempts. Please wait a moment and try again.",
    "auth/network-request-failed":
      "Could not connect. Check your connection and try again.",
    "auth/requires-recent-login":
      "Please sign in again before making this change.",
  };
  return (code && messages[code]) || "Something went wrong. Please try again.";
}
