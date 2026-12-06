"use client";
import useAdminMessagesEditItems from "@/hooks/useAdminMessagesEditItems";
import AdminMessagesEditItemsView from "../components/AdminMessagesEditItemsView";
export default function AdminMessagesEditItemsContainer(
  props: Parameters<typeof useAdminMessagesEditItems>[0],
) {
  const model = useAdminMessagesEditItems(props);
  return <AdminMessagesEditItemsView {...props} {...model} />;
}
