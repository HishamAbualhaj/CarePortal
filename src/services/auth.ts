import { apiPaths } from "@/lib/api-paths";
import { auth } from "@/firebase/config";
import apiRequest from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { sessionService } from "./session";
export interface LoginValues {
  email: string;
  password: string;
}
export const authService = {
  async login(values: LoginValues, next?: string) {
    const credential = await signInWithEmailAndPassword(
      auth,
      values.email,
      values.password,
    );
    return sessionService.start(await credential.user.getIdToken(true), next);
  },
  async register(values: Record<string, string>) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      values.email,
      values.password,
    );
    const { password, confirmpass, ...profile } = values;
    await apiRequest(apiPaths.register, "POST", {
      ...profile,
      token: await credential.user.getIdToken(true),
    });
    try {
      await sendEmailVerification(credential.user);
      return { verificationSent: true };
    } catch {
      return { verificationSent: false };
    }
  },
  resetPassword: (email: string) => sendPasswordResetEmail(auth, email),
  async resendVerification() {
    await auth.authStateReady();
    if (!auth.currentUser)
      throw new ApiError("Sign in to request another verification email.", 401);
    await sendEmailVerification(auth.currentUser);
  },
  async logout() {
    await sessionService.end();
    try {
      await signOut(auth);
    } catch {
      /* The HTTP-only session has already been cleared. */
    }
  },
};
