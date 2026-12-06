"use client";
import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import useContact from "@/hooks/useContact";
import ContactView from "../components/ContactView";
export default function ContactContainer() {
  const model = useContact();
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <ContactView {...model} />
    </PageShell>
  );
}
