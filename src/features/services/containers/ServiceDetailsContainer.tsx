import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import { sections } from "@/lib/sectionsData";
import { notFound } from "next/navigation";
import ServiceDetailsView from "../components/ServiceDetailsView";
export default async function ServiceDetailsContainer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const section = sections.find(
    (item) => item.title.replace(/\s+/g, "") === id,
  );
  if (!section) notFound();
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <ServiceDetailsView section={section} id={id} />
    </PageShell>
  );
}
