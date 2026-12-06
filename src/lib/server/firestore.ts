import { adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { idSchema } from "@/lib/validation/schemas";
import type { DecodedIdToken } from "firebase-admin/auth";
import type { DocumentData, Query } from "firebase-admin/firestore";
export const staffRoles = ["admin", "doctor"] as const;
export async function records(query: Query<DocumentData>): Promise<Record<string, any>[]> {
  const snapshot = await query.get(); return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
}
export function filtered(collection: string, values: Record<string, any>, fields: Record<string, string>) {
  let query: Query<DocumentData> = adminDB.collection(collection);
  for (const [input, field] of Object.entries(fields)) if (typeof values[input] === "string" && values[input]) query = query.where(field, "==", values[input]);
  return query;
}
export async function record(collection: string, value: unknown) {
  const ref = adminDB.collection(collection).doc(idSchema.parse(value)); const snapshot = await ref.get();
  if (!snapshot.exists) throw new ApiError("This record could not be found.", 404);
  return { ref, data: { ...snapshot.data(), id: snapshot.id } as Record<string, any> };
}
export function requireOwner(data: Record<string, any>, user: DecodedIdToken, field = "doctor_id") {
  if (user.role !== "admin" && data[field] !== user.uid) throw new ApiError("You do not have permission to change this record.", 403);
}
export function requireMessageAccess(data: Record<string, any>, user: DecodedIdToken) {
  if (data.patient_id === user.uid) return;
  requireOwner(data, user, user.role === "doctor" ? "doctor_id" : "patient_id");
}
export async function withDoctorNames(items: Record<string, any>[]) {
  const ids = [...new Set(items.map(item => item.doctor_id).filter(id => typeof id === "string" && id && !id.includes("/")))];
  if (!ids.length) return items;
  const doctors = await adminDB.getAll(...ids.map(id => adminDB.collection("doctors").doc(id)));
  const names = new Map(doctors.map(doc => [doc.id, doc.data()?.name || "Unknown"]));
  return items.map(item => ({ ...item, doctor: names.get(item.doctor_id) || "Unknown" }));
}
export function publicDoctor(doc: Record<string, any>) {
  const fields = ["id", "name", "email", "specialization", "country_graduation", "yearsofexperience", "gender", "city", "decs", "image_url"];
  return Object.fromEntries(fields.filter(field => doc[field] !== undefined).map(field => [field, doc[field]]));
}
export function pickFields(data: Record<string, any>, fields: string[]) { return Object.fromEntries(fields.filter(key => data[key] !== undefined).map(key => [key, data[key]])); }
