import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, records } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, _user, params) => {
  const input = await requestInput(req, params);
  let query = filtered("news", input, { date: "created_at" });
  if (typeof input.title === "string" && input.title) query = query.orderBy("title").startAt(input.title).endAt(input.title + "\uf8ff");
  return success(await records(query.limit(100)));
}, { auth: false });
