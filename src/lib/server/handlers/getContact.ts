import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, records } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, _user, params) => {
  const items = await records(filtered("contacts", await requestInput(req, params), { patient: "patient", date: "sent_at" }));
  return success(items);
}, { roles: ["admin"] });
