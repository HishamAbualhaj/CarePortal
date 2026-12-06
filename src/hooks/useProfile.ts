"use client";
import { ApiError } from "@/lib/api-error";
import { queryKeys } from "@/lib/query-keys";
import { fieldErrors, profileSchema } from "@/lib/validation/schemas";
import { appointmentsService } from "@/services/appointments";
import { authService } from "@/services/auth";
import { messagesService } from "@/services/messages";
import { profileService } from "@/services/profile";
import manageImage from "@/services/storage";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type ChangeEvent } from "react";
import useBookedAppointments from "./queries/useBookedAppointments";
import usePatientMessages from "./queries/usePatientMessages";
import useAction from "./useAction";
import useImageSelection from "./useImageSelection";
import useSession, { sessionKey } from "./useSession";
export default function useProfile() {
  const client = useQueryClient();
  const { user } = useSession();
  const image = useImageSelection();
  const [draft, setDraft] = useState<Record<string, any> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const values: Record<string, any> = draft ?? {
    name: user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
    date: user?.date || "",
    gender: user?.gender || "",
    address: user?.address || "",
    image_url: user?.image_url || "",
  };
  const userData: Record<string, any> = {
    ...values,
    image_url: image.preview || values.image_url,
  };
  const booked = useBookedAppointments(user?.uid);
  const messages = usePatientMessages(user?.uid);
  const save = useAction({
    mutationFn: async () => {
      const parsed = profileSchema.safeParse(values);
      if (!parsed.success) {
        const errors = fieldErrors(parsed.error);
        setErrors(errors);
        throw new ApiError("Please check the highlighted fields.", 422, errors);
      }
      const image_url = image.file
        ? await manageImage(image.file)
        : values.image_url;
      const result = await profileService.update({
        ...parsed.data,
        ...(image_url ? { image_url } : {}),
      });
      client.setQueryData(sessionKey, result.msg);
      setDraft(null);
      setErrors({});
      image.clear();
      return result;
    },
    successMessage: "Profile updated successfully.",
  });
  const cancel = useAction({
    mutationFn: (item: Record<string, any>) =>
      appointmentsService.cancel({ id: String(item.id || "") }),
    successMessage: "Appointment cancelled successfully.",
    invalidate: [queryKeys.appointments.all],
  });
  const removeMessage = useAction({
    mutationFn: (item: Record<string, any>) =>
      messagesService.removeMine({ id: String(item.id || "") }),
    successMessage: "Message deleted successfully.",
    invalidate: [queryKeys.messages.all],
  });
  const resetPassword = useAction({
    mutationFn: async () => {
      if (!user?.email) throw new ApiError("Please sign in again.", 401);
      await authService.resetPassword(user.email);
    },
    successMessage: "Password reset email requested. Check your inbox.",
  });
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = event.target;
    setDraft(previous => ({ ...values, ...previous, [id]: value }));
    setErrors((previous) => ({ ...previous, [id]: "" }));
  };
  return {
    user,
    userData,
    userImage: image.file,
    errors,
    isPending: save.isPending,
    isResettingPassword: resetPassword.isPending,
    handleChange,
    handleFileChange: image.select,
    appointments: booked.data ?? [],
    messages: messages.data ?? [],
    onSave: () => save.mutate(),
    onResetPassword: () => resetPassword.mutate(),
    onCancelAppointment: (item: Record<string, any>) =>
      cancel.mutateAsync(item),
    onDeleteMessage: (item: Record<string, any>) =>
      removeMessage.mutateAsync(item),
  };
}
