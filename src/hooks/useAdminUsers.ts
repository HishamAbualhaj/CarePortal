"use client";
import { ApiError } from "@/lib/api-error";
import { notify } from "@/lib/notifications";
import { queryKeys } from "@/lib/query-keys";
import { validateForm } from "@/lib/validation/form";
import { accountSchema, adminUserEditSchema } from "@/lib/validation/schemas";
import manageImage from "@/services/storage";
import { usersService } from "@/services/users";
import { useState } from "react";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminUsers() {
  const [file, setFile] = useState<File | null>(null);
  const [addData, setAddData] = useState<Record<string, any>>({
    image_url: "",

    name: "",

    email: "",

    password: "",

    confirmPassword: "",

    mobile: "+",

    gender: "Male",

    status: "Sick",

    date: "",

    diseases: "d1",

    fileName: "",
  });
  const [editData, setEditData] = useState<Record<string, any>>({
    name: "",

    email: "",

    mobile: "+",

    gender: "Male",

    status: "Sick",

    date: "",

    diseases: "d1",

    fileName: "",
  });
  const list = useResourceList(queryKeys.users.list, usersService.list, {
    name: "",

    gender: "",
  });
  const create = useAction({
    mutationFn: async () => {
      const values = validateForm(accountSchema, addData);
      if (addData.password !== addData.confirmPassword)
        throw new ApiError("Please check the highlighted fields.", 422, {
          confirmPassword: "Passwords do not match.",
        });
      const image_url = file
        ? (await manageImage(file)) || ""
        : values.image_url || "";
      return usersService.create({ ...values, image_url });
    },
    successMessage: "User created successfully.",
    invalidate: [queryKeys.users.all],
  });
  const update = useAction({
    mutationFn: async () => {
      const values = validateForm(adminUserEditSchema, editData);
      const image_url = file ? await manageImage(file) : undefined;
      return usersService.update({
        ...values,
        ...(image_url ? { image_url } : {}),
      });
    },
    successMessage: "Changes saved successfully.",
    invalidate: [queryKeys.users.all],
  });
  const remove = useAction({
    mutationFn: async (item: Record<string, any>) => {
      const result = await usersService.remove({ id: String(item.id || "") });
      if (item.fileName)
        await manageImage(item.fileName, "delete").catch(() =>
          notify.info(
            "The account was deleted, but its image could not be removed.",
          ),
        );
      return result;
    },
    successMessage: "Record deleted successfully.",
    invalidate: [queryKeys.users.all],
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
    isFetchingData: list.isFetching,
  };
}
