import { adminDB } from "@/firebase/adminConfig";
import { getSessionUser } from "@/lib/auth/server";
import { apiRoute, body, success } from "@/lib/server/api";
import { profileSchema } from "@/lib/validation/schemas";
import { z } from "zod";
const schema = profileSchema.extend({ image_url: z.string().url().max(2000).optional() });
export const PUT = apiRoute(async (req, user) => {
  const profile = schema.parse(await body(req));
  await adminDB.collection(user.role === "doctor" ? "doctors" : "users").doc(user.uid).update(profile);
  return success(await getSessionUser());
});
