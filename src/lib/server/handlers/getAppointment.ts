import { adminDB } from "@/firebase/adminConfig";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { filtered, records, withDoctorNames } from "@/lib/server/firestore";
export const GET = apiRoute(async (req, user, params) => {
  const input = await requestInput(req, params);
  let query = filtered("appointment", input, { status: "status", date: "date" });
  if (user.role !== "admin" && user.role !== "doctor") query = adminDB.collection("appointment").where("status", "==", "available");
  else if (user.role === "doctor") query = query.where("doctor_id", "==", user.uid);
  return success(await withDoctorNames(await records(query)));
});
