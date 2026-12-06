"use client";
import useAdminAppointmentsAddItems from "@/hooks/useAdminAppointmentsAddItems";
import AdminAppointmentsAddItemsView from "../components/AdminAppointmentsAddItemsView";
export default function AdminAppointmentsAddItemsContainer(
  props: Parameters<typeof useAdminAppointmentsAddItems>[0],
) {
  const model = useAdminAppointmentsAddItems(props);
  return <AdminAppointmentsAddItemsView {...props} {...model} />;
}
