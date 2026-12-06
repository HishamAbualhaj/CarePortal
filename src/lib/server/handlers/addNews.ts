import { adminDB } from "@/firebase/adminConfig";
import formatDate from "@/helpers/formDate";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { newsSchema } from "@/lib/validation/schemas";

export const POST = apiRoute(async (req, user, params) => {
  const input = newsSchema.parse(await requestInput(req, params));
  const created = await adminDB.collection("news").add({ ...input, doctor_id: user.uid, doctor: user.name || user.email || "Care team", created_at: formatDate(new Date()) });
  return success("Article published successfully.", 201, { id: created.id, location: `/api/v1/news/${encodeURIComponent(created.id)}` });
}, { roles: ["admin", "doctor"] });
