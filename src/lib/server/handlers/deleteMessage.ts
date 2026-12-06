import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record, requireMessageAccess } from "@/lib/server/firestore";
export const DELETE = apiRoute(async (req, user, params) => {
  const { ref, data } = await record("messages", (await requestInput(req, params)).id);
  requireMessageAccess(data, user);
  await ref.delete();
  return success("Message deleted successfully.");
});
