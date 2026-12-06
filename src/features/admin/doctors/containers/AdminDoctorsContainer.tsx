"use client";
import DashboardShell from "@/components/layouts/dashboard/DashboardShell";
import DashoardHeader from "@/components/layouts/dashboard/DashoardHeader";
import SideBar from "@/components/layouts/dashboard/SideBar";
import AddDoctor from "@/features/admin/doctors/containers/AdminDoctorsAddDoctorContainer";
import useAdminDoctors from "@/hooks/useAdminDoctors";
import AdminDoctorsView from "../components/AdminDoctorsView";
export default function AdminDoctorsContainer() {
  const model = useAdminDoctors();
  return (
    <DashboardShell
      navigation={<SideBar />}
      header={<DashoardHeader name={model.user.user?.name || ""} />}
    >
      <AdminDoctorsView AddDoctor={AddDoctor} {...model} />
    </DashboardShell>
  );
}
