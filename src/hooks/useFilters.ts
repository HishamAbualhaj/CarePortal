"use client";
import type { RecordFilters } from "@/types/entities";
import { useState } from "react";
export default function useFilters<T extends RecordFilters>(initial: T) {
  const [filterData, setFilterData] = useState<T>(initial);
  const [appliedFilters, setAppliedFilters] = useState<T>(initial);
  return {
    filterData,
    setFilterData,
    appliedFilters,
    applyFilters: () => setAppliedFilters({ ...filterData }),
  };
}
