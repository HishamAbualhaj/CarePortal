import { adminDB } from "@/firebase/adminConfig";
import { record, records } from "@/lib/server/firestore";
export async function getArticle(id: string) {
  return (await record("news", id)).data;
}
export function getLatestNews() {
  return records(
    adminDB.collection("news").orderBy("created_at", "desc").limit(4),
  );
}
