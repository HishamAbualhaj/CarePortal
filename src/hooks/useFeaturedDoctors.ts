"use client";
import useDoctorSearch from "./queries/useDoctorSearch";
export default function useFeaturedDoctors() {
  const { data, isLoading, isError } = useDoctorSearch({ limit: 4 });
  return { isLoading, isError, doctors: data ?? [] };
}
