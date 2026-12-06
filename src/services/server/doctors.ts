import { publicDoctor, record } from "@/lib/server/firestore";
export async function getDoctor(id: string) {
  return publicDoctor((await record("doctors", id)).data);
}
