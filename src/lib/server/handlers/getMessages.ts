import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, records, withDoctorNames } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, user, params) => {
  let query = filtered("messages", await requestInput(req, params), { patient: "patient" });
  if (user.role === "doctor") query = query.where("doctor_id", "==", user.uid);
  return success(await withDoctorNames(await records(query)));
}, { roles: ["admin", "doctor"] });
