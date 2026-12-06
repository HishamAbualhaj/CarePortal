"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import AddItems from "@/features/admin/news/containers/AdminNewsAddItemsContainer";
import EditItems from "@/features/admin/news/containers/AdminNewsEditItemsContainer";
import useAdminNews from "@/hooks/useAdminNews";
import AdminNewsView from "../components/AdminNewsView";
export default function AdminNewsContainer() {
  const model = useAdminNews();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminNewsView AddItems={AddItems} EditItems={EditItems} {...model} />
    </DashboardShell>
  );
}
