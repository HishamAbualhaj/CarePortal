import { adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { idSchema } from "@/lib/validation/schemas";
export const DELETE = apiRoute(async (req, user, params) => {
  const id = idSchema.parse((await requestInput(req, params)).id);
  const ref = adminDB.collection("appointment").doc(id);
  await adminDB.runTransaction(async transaction => {
    const appointment = await transaction.get(ref);
    if (!appointment.exists) throw new ApiError("This appointment could not be found.", 404);
    const data = appointment.data()!;
    if (user.role !== "admin" && data.patient_id !== user.uid) throw new ApiError("You do not have permission to cancel this appointment.", 403);
    if (data.status !== "booked") throw new ApiError("This appointment is no longer booked.", 409);
    transaction.update(ref, { status: "available", patient_id: "", patient: "", message: "" });
  });
  return success("Appointment cancelled successfully.");
});
