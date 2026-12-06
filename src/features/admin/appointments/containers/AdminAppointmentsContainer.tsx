"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import AddItems from "@/features/admin/appointments/containers/AdminAppointmentsAddItemsContainer";
import EditItems from "@/features/admin/appointments/containers/AdminAppointmentsEditItemsContainer";
import useAdminAppointments from "@/hooks/useAdminAppointments";
import AdminAppointmentsView from "../components/AdminAppointmentsView";
export default function AdminAppointmentsContainer() {
  const model = useAdminAppointments();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminAppointmentsView
        AddItems={AddItems}
        EditItems={EditItems}
        {...model}
      />
    </DashboardShell>
  );
}
