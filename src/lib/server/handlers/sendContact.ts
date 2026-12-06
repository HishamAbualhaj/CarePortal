import { adminDB } from "@/firebase/adminConfig";
import formatDate from "@/helpers/formDate";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { contactSchema } from "@/lib/validation/schemas";
export const POST = apiRoute(async (req, _user, params) => {
  const input = contactSchema.parse(await requestInput(req, params));
  const created = await adminDB.collection("contacts").add({ ...input, patient: input.name, sent_at: formatDate(new Date()) });
  return success("Message sent successfully.", 201, { id: created.id, location: `/api/v1/contact/${encodeURIComponent(created.id)}` });
}, { auth: false });
