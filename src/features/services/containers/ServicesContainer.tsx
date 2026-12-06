import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import { sections } from "@/lib/sectionsData";
import ServicesView from "../components/ServicesView";
export default function ServicesContainer() {
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <ServicesView services={sections} />
    </PageShell>
  );
}
