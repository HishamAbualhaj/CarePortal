"use client";
import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import PickItems from "@/features/appointments/containers/AppointmentsPickItemsContainer";
import useAppointments from "@/hooks/useAppointments";
import AppointmentsView from "../components/AppointmentsView";
export default function AppointmentsContainer() {
  const model = useAppointments();
  return (
    <PageShell header={<Header />} footer={<Footer />}>
      <AppointmentsView PickItems={PickItems} {...model} />
    </PageShell>
  );
}
