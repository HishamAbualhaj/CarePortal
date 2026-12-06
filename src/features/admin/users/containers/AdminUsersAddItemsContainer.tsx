"use client";
import useAdminUsersAddItems from "@/hooks/useAdminUsersAddItems";
import AdminUsersAddItemsView from "../components/AdminUsersAddItemsView";
export default function AdminUsersAddItemsContainer(
  props: Parameters<typeof useAdminUsersAddItems>[0],
) {
  const model = useAdminUsersAddItems(props);
  return <AdminUsersAddItemsView {...props} {...model} />;
}
