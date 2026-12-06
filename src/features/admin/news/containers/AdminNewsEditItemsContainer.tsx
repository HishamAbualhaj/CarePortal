"use client";
import useAdminNewsEditItems from "@/hooks/useAdminNewsEditItems";
import AdminNewsEditItemsView from "../components/AdminNewsEditItemsView";
export default function AdminNewsEditItemsContainer(
  props: Parameters<typeof useAdminNewsEditItems>[0],
) {
  const model = useAdminNewsEditItems(props);
  return <AdminNewsEditItemsView {...props} {...model} />;
}
