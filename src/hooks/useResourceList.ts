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
  const queryKey = key(user.user?.uid, filters.appliedFilters);
  const query = useQuery({
    queryKey,
    queryFn: () => fetcher(filters.appliedFilters),
    select: (response) => response.msg,
    enabled: !!user.user,
    // Retain rows across filter changes only within the same resource and session.
    placeholderData: (previousData, previousQuery) =>
      JSON.stringify(previousQuery?.queryKey.slice(0, -1)) ===
      JSON.stringify(queryKey.slice(0, -1)) ? previousData : undefined,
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
    isLoadingData: user.isPending || (!!user.user && query.isPending),
    isError: query.isError,
    setFilterData: filters.setFilterData,
    applyFilters,
  };
}
