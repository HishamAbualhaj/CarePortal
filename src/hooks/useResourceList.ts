"use client";
import type { ApiResponse } from "@/lib/api-client";
import type { RecordFilters } from "@/types/entities";
import { useQuery, type QueryKey } from "@tanstack/react-query";
import useFilters from "./useFilters";
import useSession from "./useSession";
export default function useResourceList<T>(
  key: (uid: string | undefined, filters: RecordFilters) => QueryKey,
  fetcher: (filters: RecordFilters) => Promise<ApiResponse<T[]>>,
  initialFilters: RecordFilters,
) {
  const user = useSession();
  const filters = useFilters(initialFilters);
  const query = useQuery({
    queryKey: key(user.user?.uid, filters.appliedFilters),
    queryFn: () => fetcher(filters.appliedFilters),
    select: (response) => response.msg,
    enabled: !!user.user,
  });
  const applyFilters = () => {
    if (
      JSON.stringify(filters.filterData) ===
      JSON.stringify(filters.appliedFilters)
    )
      void query.refetch();
    else filters.applyFilters();
  };
  return {
    user,
    records: query.data ?? [],
    isFetching: query.isFetching,
    isError: query.isError,
    setFilterData: filters.setFilterData,
    applyFilters,
  };
}
