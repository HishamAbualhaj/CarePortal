"use client";
import useAdminNewsAddItems from "@/hooks/useAdminNewsAddItems";
import AdminNewsAddItemsView from "../components/AdminNewsAddItemsView";
export default function AdminNewsAddItemsContainer(
  props: Parameters<typeof useAdminNewsAddItems>[0],
) {
  const model = useAdminNewsAddItems(props);
  return <AdminNewsAddItemsView {...props} {...model} />;
}
