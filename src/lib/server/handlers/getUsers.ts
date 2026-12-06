import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, records } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, _user, params) => {
  const items = await records(filtered("users", await requestInput(req, params), { name: "name", gender: "gender" }));
  return success(items.filter(item => item.role !== "admin"));
}, { roles: ["admin"] });
