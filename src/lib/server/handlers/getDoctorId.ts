import { apiRoute, requestInput, success } from "@/lib/server/api";
import { publicDoctor, record } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, _user, params) => {
  const { data } = await record("doctors", (await requestInput(req, params)).id);
  return success(publicDoctor(data));
}, { auth: false });
