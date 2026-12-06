"use client";
import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import useDoctors from "@/hooks/useDoctors";
import DoctorsView from "../components/DoctorsView";
export default function DoctorsContainer() {
  const model = useDoctors();
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <DoctorsView {...model} />
    </PageShell>
  );
}
