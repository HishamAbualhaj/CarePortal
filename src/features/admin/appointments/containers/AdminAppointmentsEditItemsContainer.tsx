"use client";
import useAdminAppointmentsEditItems from "@/hooks/useAdminAppointmentsEditItems";
import AdminAppointmentsEditItemsView from "../components/AdminAppointmentsEditItemsView";
export default function AdminAppointmentsEditItemsContainer(
  props: Parameters<typeof useAdminAppointmentsEditItems>[0],
) {
  const model = useAdminAppointmentsEditItems(props);
  return <AdminAppointmentsEditItemsView {...props} {...model} />;
}
