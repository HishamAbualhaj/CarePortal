"use client";
import { ApiError } from "@/lib/api-error";
import { queryKeys } from "@/lib/query-keys";
import { messagesService } from "@/services/messages";
import { useState } from "react";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminMessages() {
  const [editMessage, setEditMessage] = useState<Record<string, any>>({
    doctor_id: "",

    patient_id: "",

    reply: "",
  });
  const list = useResourceList(queryKeys.messages.list, messagesService.list, {
    patient: "",
  });
  const update = useAction({
    mutationFn: async () => {
      if (!editMessage.reply?.trim())
        throw new ApiError("Please check the highlighted fields.", 422, {
          reply: "Enter your reply.",
        });
      return messagesService.reply(editMessage);
    },
    successMessage: "Reply saved successfully.",
    invalidate: [queryKeys.messages.all],
  });
  const remove = useAction({
    mutationFn: async (item: Record<string, any>) => {
      const result = await messagesService.remove({
        id: String(item.id || ""),
      });
      return result;
    },
    successMessage: "Record deleted successfully.",
    invalidate: [queryKeys.messages.all],
  });
  return {
    user: list.user,
    records: list.records,
    isFetching: list.isFetching,
    isLoadingData: list.isLoadingData,
    setFilterData: list.setFilterData,
    applyFilters: list.applyFilters,
    editMessage,
    setEditMessage,
    onUpdate: () => update.mutateAsync(),
    isUpdating: update.isPending,
    onDelete: (item: Record<string, any>) => remove.mutateAsync(item),
    isDeleting: remove.isPending,
    isLoading: update.isPending || remove.isPending,
  };
}
