import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, publicDoctor, records } from "@/lib/server/firestore";
import { z } from "zod";
const schema = z.object({
  country: z.string().max(100).optional(), speciality: z.string().max(100).optional(),
  name: z.string().max(100).optional(), gender: z.string().max(20).optional(),
  search: z.string().max(100).optional(), limit: z.coerce.number().int().min(1).max(100).default(100),
});
export const GET = apiRoute(async (req, user, params) => {
  const input = schema.parse(await requestInput(req, params));
  const query = filtered("doctors", input, { name: "name", country: "country_graduation", speciality: "specialization", gender: "gender" });
  const items = (await records(query.limit(input.limit))).filter(item => !input.search || String(item.name).toLowerCase().includes(input.search.toLowerCase()));
  return success(user?.role === "admin" ? items : items.map(publicDoctor));
}, { auth: "optional" });
