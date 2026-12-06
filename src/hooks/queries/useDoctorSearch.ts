"use client";
import { queryKeys } from "@/lib/query-keys";
import { doctorsService } from "@/services/doctors";
import type { DoctorFilters } from "@/types/entities";
import { useQuery } from "@tanstack/react-query";
export default function useDoctorSearch(filters: DoctorFilters) {
  return useQuery({
    queryKey: queryKeys.doctors.search(filters),
    queryFn: () => doctorsService.search(filters),
    select: (response) => response.msg,
  });
}
