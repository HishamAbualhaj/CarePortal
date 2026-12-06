"use client";
import { queryKeys } from "@/lib/query-keys";
import { contactsService } from "@/services/contacts";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminContacts() {
  const list = useResourceList(queryKeys.contacts.list, contactsService.list, {
    patient: "",

    date: "",
  });
  const remove = useAction({
    mutationFn: async (item: Record<string, any>) => {
      const result = await contactsService.remove({
        id: String(item.id || ""),
      });
      return result;
    },
    successMessage: "Record deleted successfully.",
    invalidate: [queryKeys.contacts.all],
  });
  return {
    user: list.user,
    records: list.records,
    isFetching: list.isFetching,
    isLoadingData: list.isLoadingData,
    setFilterData: list.setFilterData,
    applyFilters: list.applyFilters,
    onDelete: (item: Record<string, any>) => remove.mutateAsync(item),
    isDeleting: remove.isPending,
    isLoading: remove.isPending,
  };
}
