"use client";
import { useState, type ChangeEvent } from "react";
import useDoctorSearch from "./queries/useDoctorSearch";
const initialFilters = { search: "", country: "", speciality: "", gender: "" };
export default function useDoctors() {
  const [searchData, setSearchData] = useState(initialFilters);
  const { data, isLoading, isError } = useDoctorSearch(searchData);
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) =>
    setSearchData((previous) => ({
      ...previous,
      [event.target.id]: event.target.value,
    }));
  return {
    searchData,
    doctors: data ?? [],
    isLoading,
    isError,
    handleChange,
    clearFilters: () => setSearchData(initialFilters),
  };
}
