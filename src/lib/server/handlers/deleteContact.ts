import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
export const DELETE = apiRoute(async (req, user, params) => {
  const { ref, data } = await record("contacts", (await requestInput(req, params)).id);

  await ref.delete();
  return success("Contact deleted successfully.");
}, { roles: ["admin"] });
