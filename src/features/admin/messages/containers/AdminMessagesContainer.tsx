"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import EditItems from "@/features/admin/messages/containers/AdminMessagesEditItemsContainer";
import useAdminMessages from "@/hooks/useAdminMessages";
import AdminMessagesView from "../components/AdminMessagesView";
export default function AdminMessagesContainer() {
  const model = useAdminMessages();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminMessagesView EditItems={EditItems} {...model} />
    </DashboardShell>
  );
}
