"use client";
import { queryKeys } from "@/lib/query-keys";
import { newsService } from "@/services/news";
import { useQuery } from "@tanstack/react-query";
import { useState, type ChangeEvent } from "react";
export default function useNews() {
  const [inputData, setInputData] = useState("");
  const list = useQuery({
    queryKey: queryKeys.news.list(),
    queryFn: () => newsService.list(),
    select: (response) => response.msg,
  });
  const recent = useQuery({
    queryKey: queryKeys.news.recent(inputData),
    queryFn: () => newsService.recent({ search: inputData }),
    select: (response) => response.msg,
    staleTime: 60000,
  });
  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    setInputData(event.target.value);
  return {
    inputData,
    articles: list.data ?? [],
    recentArticles: recent.data ?? [],
    handleChange,
    isLoading: list.isLoading || recent.isLoading,
  };
}
