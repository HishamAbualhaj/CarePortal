import { adminAuth } from "@/firebase/adminConfig";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
import { adminUserEditSchema } from "@/lib/validation/schemas";

export const PUT = apiRoute(async (req, _user, params) => {
  const { id, ...profile } = adminUserEditSchema.parse(await requestInput(req, params));
  const { ref } = await record("users", id);
  await adminAuth.updateUser(id, { displayName: profile.name, email: profile.email });
  await ref.update(profile); return success("User updated successfully.");
}, { roles: ["admin"] });
