"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import AddItems from "@/features/admin/users/containers/AdminUsersAddItemsContainer";
import EditItems from "@/features/admin/users/containers/AdminUsersEditItemsContainer";
import useAdminUsers from "@/hooks/useAdminUsers";
import AdminUsersView from "../components/AdminUsersView";
export default function AdminUsersContainer() {
  const model = useAdminUsers();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminUsersView AddItems={AddItems} EditItems={EditItems} {...model} />
    </DashboardShell>
  );
}
