import { getLatestNews } from "@/services/server/news";
import FeaturedNewsView from "../components/FeaturedNewsView";
export default async function FeaturedNewsContainer() {
  let news: Record<string, any>[] = [],
    status = true;
  try {
    news = await getLatestNews();
  } catch {
    status = false;
  }
  return <FeaturedNewsView news={news} status={status} />;
}
