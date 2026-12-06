"use client";
import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import useNews from "@/hooks/useNews";
import NewsView from "../components/NewsView";
export default function NewsContainer() {
  const model = useNews();
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <NewsView {...model} />
    </PageShell>
  );
}
