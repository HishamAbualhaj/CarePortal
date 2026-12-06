"use client";
import useSession from "@/hooks/useSession";
import { queryKeys } from "@/lib/query-keys";
import { doctorsService } from "@/services/doctors";
import { useQuery } from "@tanstack/react-query";
export default function useDoctorOptions() {
  const { user } = useSession();
  return useQuery({
    queryKey: queryKeys.doctors.list(user?.uid, {}),
    queryFn: () => doctorsService.list(),
    select: (response) => response.msg,
    enabled: !!user,
  });
}
