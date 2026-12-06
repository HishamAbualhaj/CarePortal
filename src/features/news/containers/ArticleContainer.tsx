import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import { ApiError } from "@/lib/api-error";
import { getArticle } from "@/services/server/news";
import { notFound } from "next/navigation";
import ArticleView from "../components/ArticleView";
export default async function ArticleContainer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let article: Record<string, any>;
  try {
    article = await getArticle(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <ArticleView article={article} />
    </PageShell>
  );
}
