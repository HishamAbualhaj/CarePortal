import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import { ApiError } from "@/lib/api-error";
import { getDoctor } from "@/services/server/doctors";
import { notFound } from "next/navigation";
import DoctorDetailsView from "../components/DoctorDetailsView";
export default async function DoctorDetailsContainer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let doctor: Record<string, any>;
  try {
    doctor = await getDoctor(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <DoctorDetailsView doctor={doctor} />
    </PageShell>
  );
}
