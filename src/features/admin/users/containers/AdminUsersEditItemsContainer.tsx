"use client";
import useAdminUsersEditItems from "@/hooks/useAdminUsersEditItems";
import AdminUsersEditItemsView from "../components/AdminUsersEditItemsView";
export default function AdminUsersEditItemsContainer(
  props: Parameters<typeof useAdminUsersEditItems>[0],
) {
  const model = useAdminUsersEditItems(props);
  return <AdminUsersEditItemsView {...props} {...model} />;
}
