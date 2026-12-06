"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import useAdminContacts from "@/hooks/useAdminContacts";
import AdminContactsView from "../components/AdminContactsView";
export default function AdminContactsContainer() {
  const model = useAdminContacts();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminContactsView {...model} />
    </DashboardShell>
  );
}
