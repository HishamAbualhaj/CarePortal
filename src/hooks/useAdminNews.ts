"use client";
import { queryKeys } from "@/lib/query-keys";
import { validateForm } from "@/lib/validation/form";
import { newsEditSchema, newsSchema } from "@/lib/validation/schemas";
import { newsService } from "@/services/news";
import manageImage from "@/services/storage";
import { useState } from "react";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminNews() {
  const [file, setFile] = useState<File | null>(null);
  const [addData, setAddData] = useState<Record<string, any>>({
    image_url: "",

    title: "",

    description: "",

    fileName: "",

    doctor: "",
  });
  const [editData, setEditData] = useState<Record<string, any>>({
    image_url: "",

    title: "",

    description: "",

    fileName: "",
  });
  const list = useResourceList(queryKeys.news.manage, newsService.list, {
    title: "",

    date: "",
  });
  const create = useAction({
    mutationFn: async () => {
      const values = validateForm(newsSchema, addData);
      const image_url = file
        ? (await manageImage(file)) || ""
        : values.image_url || "";
      return newsService.create({ ...values, image_url });
    },
    successMessage: "Article created successfully.",
    invalidate: [queryKeys.news.all],
  });
  const update = useAction({
    mutationFn: async () => {
      const values = validateForm(newsEditSchema, editData);
      const image_url = file ? await manageImage(file) : undefined;
      return newsService.update({
        ...values,
        ...(image_url ? { image_url } : {}),
      });
    },
    successMessage: "Changes saved successfully.",
    invalidate: [queryKeys.news.all],
  });
  const remove = useAction({
    mutationFn: async (item: Record<string, any>) => {
      const result = await newsService.remove({ id: String(item.id || "") });
      return result;
    },
    successMessage: "Record deleted successfully.",
    invalidate: [queryKeys.news.all],
  });
  return {
    user: list.user,
    records: list.records,
    isFetching: list.isFetching,
    isLoadingData: list.isLoadingData,
    setFilterData: list.setFilterData,
    applyFilters: list.applyFilters,
    file,
    setFile,
    addData,
    setAddData,
    editData,
    setEditData,
    onCreate: () => create.mutateAsync(),
    isCreating: create.isPending,
    onUpdate: () => update.mutateAsync(),
    isUpdating: update.isPending,
    onDelete: (item: Record<string, any>) => remove.mutateAsync(item),
    isDeleting: remove.isPending,
    isLoading: create.isPending || update.isPending || remove.isPending,
  };
}
