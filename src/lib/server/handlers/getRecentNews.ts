import { adminDB } from "@/firebase/adminConfig";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { records } from "@/lib/server/firestore";
import { z } from "zod";
export const GET = apiRoute(async (req, _user, params) => {
  const input = z.object({ search: z.string().trim().max(100).optional() }).parse(await requestInput(req, params));
  const items = await records(adminDB.collection("news").orderBy("created_at", "desc").limit(input.search ? 100 : 4));
  return success(items.filter(item => !input.search || String(item.title).toLowerCase().includes(input.search.toLowerCase())).slice(0, input.search ? 5 : 4));
}, { auth: false });
