import { adminAuth, adminDB } from "@/firebase/adminConfig";
import { accountSchema } from "@/lib/validation/schemas";
import type { NextRequest } from "next/server";
import { body, success } from "./api";

export async function createAccount(req: NextRequest, role: "doctor" | "user") {
  const input = accountSchema.parse(await body(req));
  const { password, ...profile } = input;
  const user = await adminAuth.createUser({ displayName: input.name, email: input.email, password, emailVerified: false });
  try {
    await adminAuth.setCustomUserClaims(user.uid, { role });
    const data = Object.fromEntries(Object.entries({ ...profile, id: user.uid, role, status: "inactive", decs: profile.desc }).filter(([key, value]) => value !== undefined && key !== "desc"));
    await adminDB.collection(role === "doctor" ? "doctors" : "users").doc(user.uid).set(data);
  } catch (error) { await adminAuth.deleteUser(user.uid).catch(() => console.error("Could not roll back account creation")); throw error; }
  return success(`${role === "doctor" ? "Doctor" : "User"} created successfully.`, 201, {
    id: user.uid,
    location: `/api/v1/${role === "doctor" ? "doctors" : "users"}/${encodeURIComponent(user.uid)}`,
  });
}
