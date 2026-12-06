import { beforeEach, describe, it, expect, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  auth: {
    currentUser: null as null | { uid: string },
    authStateReady: vi.fn(),
  },
  signIn: vi.fn(),
  signUp: vi.fn(),
  verifyEmail: vi.fn(),
  resetPassword: vi.fn(),
  signOut: vi.fn(),
  getToken: vi.fn(),
  start: vi.fn(),
  end: vi.fn(),
  request: vi.fn(),
}));
vi.mock("@/firebase/config", () => ({ auth: mocks.auth }));
vi.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: mocks.signIn,
  createUserWithEmailAndPassword: mocks.signUp,
  sendEmailVerification: mocks.verifyEmail,
  sendPasswordResetEmail: mocks.resetPassword,
  signOut: mocks.signOut,
}));
vi.mock("@/services/session", () => ({
  sessionService: { start: mocks.start, end: mocks.end },
}));
vi.mock("@/lib/api-client", () => ({ default: mocks.request }));
import { authService } from "@/services/auth";
beforeEach(() => {
  mocks.getToken.mockResolvedValue("resolved-token");
  mocks.signIn.mockResolvedValue({ user: { getIdToken: mocks.getToken } });
  mocks.signUp.mockResolvedValue({ user: { getIdToken: mocks.getToken } });
  mocks.verifyEmail.mockResolvedValue(undefined);
  mocks.start.mockResolvedValue({ status: true, redirectTo: "/profile" });
  mocks.end.mockResolvedValue({ status: true });
  mocks.request.mockResolvedValue({ status: true });
  mocks.signOut.mockResolvedValue(undefined);
  mocks.auth.authStateReady.mockResolvedValue(undefined);
  mocks.auth.currentUser = null;
});
describe("Firebase authentication service", () => {
  it("awaits the ID token before exchanging it for a session", async () => {
    await authService.login(
      { email: "patient@example.com", password: "example123" },
      "/appointment",
    );
    expect(mocks.getToken).toHaveBeenCalledWith(true);
    expect(mocks.start).toHaveBeenCalledWith("resolved-token", "/appointment");
  });
  it("does not send passwords or a token promise to the profile endpoint", async () => {
    const result = await authService.register({
      email: "patient@example.com",
      name: "Patient",
      password: "example123",
      confirmpass: "example123",
    });
    expect(mocks.request).toHaveBeenCalledWith("/api/v1/auth/register", "POST", {
      email: "patient@example.com",
      name: "Patient",
      token: "resolved-token",
    });
    expect(result.verificationSent).toBe(true);
  });
  it("preserves account creation if sending verification fails", async () => {
    mocks.verifyEmail.mockRejectedValue(
      new Error("mail temporarily unavailable"),
    );
    expect(
      await authService.register({
        email: "patient@example.com",
        password: "example123",
      }),
    ).toEqual({ verificationSent: false });
  });
  it("does not clear local auth if deleting the server session fails", async () => {
    mocks.end.mockRejectedValue(new Error("offline"));
    await expect(authService.logout()).rejects.toThrow("offline");
    expect(mocks.signOut).not.toHaveBeenCalled();
  });
  it("finishes logout when the server session is cleared but local cleanup fails", async () => {
    mocks.signOut.mockRejectedValue(new Error("local cleanup failed"));
    await expect(authService.logout()).resolves.toBeUndefined();
  });
  it("checks Firebase readiness before resending verification", async () => {
    await expect(authService.resendVerification()).rejects.toMatchObject({
      status: 401,
    });
    expect(mocks.auth.authStateReady).toHaveBeenCalled();
    expect(mocks.verifyEmail).not.toHaveBeenCalled();
  });
});
