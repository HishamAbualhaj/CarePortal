"use client";
import useAdminDoctorsAddDoctor from "@/hooks/useAdminDoctorsAddDoctor";
import AdminDoctorsAddDoctorView from "../components/AdminDoctorsAddDoctorView";
export default function AdminDoctorsAddDoctorContainer(
  props: Parameters<typeof useAdminDoctorsAddDoctor>[0],
) {
  const model = useAdminDoctorsAddDoctor(props);
  return <AdminDoctorsAddDoctorView {...props} {...model} />;
}
