import { adminAuth, adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { apiRoute, body, success } from "@/lib/server/api";
import { registrationProfileSchema } from "@/lib/validation/schemas";
export const POST = apiRoute(
  async (req) => {
    const { token, ...profile } = registrationProfileSchema.parse(
      await body(req),
    );
    let user;
    try {
      user = await adminAuth.verifyIdToken(token, true);
    } catch {
      throw new ApiError(
        "Please sign in to finish creating your profile.",
        401,
      );
    }
    if (Date.now() / 1000 - user.auth_time > 300)
      throw new ApiError("Please sign in again to finish registration.", 401);
    const ref = adminDB.collection("users").doc(user.uid);
    await adminDB.runTransaction(async (transaction) => {
      const existing = await transaction.get(ref);
      if (existing.exists)
        throw new ApiError(
          "This account already has a profile. Please sign in.",
          409,
        );
      transaction.set(ref, {
        ...profile,
        email: user.email || profile.email,
        id: user.uid,
        role: "user",
        status: "inactive",
        image_url: "",
      });
    });
    return success("Your account has been created.", 201);
  },
  { auth: false },
);
