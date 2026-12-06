"use client";
import { queryKeys } from "@/lib/query-keys";
import { appointmentsService } from "@/services/appointments";
import { useQuery } from "@tanstack/react-query";
export default function useBookedAppointments(uid: string | undefined) {
  return useQuery({
    queryKey: queryKeys.appointments.booked(uid),
    queryFn: appointmentsService.booked,
    select: (response) => response.msg,
    enabled: !!uid,
  });
}
