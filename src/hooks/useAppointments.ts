"use client";
import { queryKeys } from "@/lib/query-keys";
import { appointmentsService } from "@/services/appointments";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import useAction from "./useAction";
import useSession from "./useSession";
export default function useAppointments() {
  const userContext = useSession();
  const [pickData, setPickData] = useState<Record<string, any>>({});
  const list = useQuery({
    queryKey: queryKeys.appointments.list(userContext.user?.uid),
    queryFn: () => appointmentsService.list(),
    select: (response) => response.msg,
    enabled: !!userContext.user,
  });
  const book = useAction({
    mutationFn: () => appointmentsService.book(pickData),
    successMessage: "Appointment booked successfully.",
    invalidate: [queryKeys.appointments.all],
  });
  return {
    userContext,
    setPickData,
    appointments: list.data ?? [],
    isLoading: book.isPending,
    onBook: () => book.mutateAsync(),
  };
}
