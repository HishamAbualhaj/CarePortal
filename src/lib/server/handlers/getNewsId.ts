import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, _user, params) => {
  const { data } = await record("news", (await requestInput(req, params)).id);
  return success(data);
}, { auth: false });
