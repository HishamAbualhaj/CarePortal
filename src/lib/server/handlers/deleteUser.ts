import { adminAuth } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
export const DELETE = apiRoute(async (req, user, params) => {
  const { ref, data } = await record("users", (await requestInput(req, params)).id);
  if (data.id === user.uid || data.role === "admin") throw new ApiError("Administrator accounts cannot be deleted here.", 403);
  await adminAuth.deleteUser(data.id); await ref.delete();
  return success("User deleted successfully.");
}, { roles: ["admin"] });
