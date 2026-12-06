"use client";
import { queryKeys } from "@/lib/query-keys";
import { validateForm } from "@/lib/validation/form";
import {
  appointmentEditSchema,
  appointmentSchema,
} from "@/lib/validation/schemas";
import { appointmentsService } from "@/services/appointments";
import { useState } from "react";
import useDoctorOptions from "./queries/useDoctorOptions";
import useAction from "./useAction";
import useResourceList from "./useResourceList";
export default function useAdminAppointments() {
  const [addAppointment, setAddAppointment] = useState<Record<string, any>>({
    doctor_id: "",

    patient_id: "",

    doctor: "",

    patient: "",

    date: "",

    time: "",

    status: "",
  });
  const [editAppointment, setEditAppointment] = useState<Record<string, any>>({
    doctor_id: "",

    patient_id: "",

    doctor: "",

    date: "",

    time: "",

    status: "",
  });
  const list = useResourceList(
    queryKeys.appointments.list,
    appointmentsService.list,
    {
      status: "",

      date: "",
    },
  );
  const create = useAction({
    mutationFn: async () => {
      const values = validateForm(appointmentSchema, addAppointment);
      return appointmentsService.create(values);
    },
    successMessage: "Appointment created successfully.",
    invalidate: [queryKeys.appointments.all],
  });
  const update = useAction({
    mutationFn: async () => {
      const values = validateForm(appointmentEditSchema, editAppointment);
      return appointmentsService.update(values);
    },
    successMessage: "Changes saved successfully.",
    invalidate: [queryKeys.appointments.all],
  });
  const remove = useAction({
    mutationFn: async (item: Record<string, any>) => {
      const result = await appointmentsService.remove({
        id: String(item.id || ""),
      });
      return result;
    },
    successMessage: "Record deleted successfully.",
    invalidate: [queryKeys.appointments.all],
  });
  const doctors = useDoctorOptions();
  return {
    user: list.user,
    records: list.records,
    isFetching: list.isFetching,
    isLoadingData: list.isLoadingData,
    setFilterData: list.setFilterData,
    applyFilters: list.applyFilters,
    addAppointment,
    setAddAppointment,
    editAppointment,
    setEditAppointment,
    onCreate: () => create.mutateAsync(),
    isCreating: create.isPending,
    onUpdate: () => update.mutateAsync(),
    isUpdating: update.isPending,
    onDelete: (item: Record<string, any>) => remove.mutateAsync(item),
    isDeleting: remove.isPending,
    isLoading: create.isPending || update.isPending || remove.isPending,
    doctorOptions: doctors.data ?? [],
    hasDoctorOptions: doctors.isSuccess,
    areDoctorsLoading: doctors.isFetching,
  };
}
