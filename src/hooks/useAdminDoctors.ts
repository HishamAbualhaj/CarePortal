"use client";
import { ApiError } from "@/lib/api-error";
import { queryKeys } from "@/lib/query-keys";
import { validateForm } from "@/lib/validation/form";
import { accountSchema } from "@/lib/validation/schemas";
import { doctorsService } from "@/services/doctors";
import manageImage from "@/services/storage";
import { useState } from "react";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminDoctors() {
  const [addData, setAddData] = useState<Record<string, any>>({
    image_url: "",

    name: "",

    email: "",

    password: "",

    confirmPassword: "",

    mobile: "+",

    specialization: "",

    yearsofexperience: "",

    gender: "Male",

    city: "",

    date: "",

    desc: "",

    country_graduation: "",

    fileName: null,
  });
  const [file, setFile] = useState<File | null>(null);
  const list = useResourceList(queryKeys.doctors.list, doctorsService.list, {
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
      return doctorsService.create({ ...values, image_url });
    },
    successMessage: "Doctor created successfully.",
    invalidate: [queryKeys.doctors.all],
  });
  return {
    user: list.user,
    records: list.records,
    isFetching: list.isFetching,
    isLoadingData: list.isLoadingData,
    setFilterData: list.setFilterData,
    applyFilters: list.applyFilters,
    addData,
    setAddData,
    file,
    setFile,
    onCreate: () => create.mutateAsync(),
    isCreating: create.isPending,
    isLoading: create.isPending,
    isFetchingData: list.isFetching,
  };
}
