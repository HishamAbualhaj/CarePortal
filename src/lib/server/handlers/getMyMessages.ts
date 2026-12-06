import { adminDB } from "@/firebase/adminConfig";
import { apiRoute, success } from "@/lib/server/api";
import { records, withDoctorNames } from "@/lib/server/firestore";
export const GET = apiRoute(async (_req, user) => {
  let query = adminDB.collection("messages").where("patient_id", "==", user.uid);

  return success(await withDoctorNames(await records(query)));
});
