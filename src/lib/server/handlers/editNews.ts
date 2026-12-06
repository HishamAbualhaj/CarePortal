import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record, requireOwner } from "@/lib/server/firestore";
import { newsEditSchema } from "@/lib/validation/schemas";

export const PUT = apiRoute(async (req, user, params) => {
  const input = newsEditSchema.parse(await requestInput(req, params));
  const { ref, data } = await record("news", input.id); requireOwner(data, user); const { id, ...changes } = input; await ref.update(changes);
  return success("Article updated successfully.");
}, { roles: ["admin", "doctor"] });
