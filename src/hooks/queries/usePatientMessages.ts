"use client";
import { queryKeys } from "@/lib/query-keys";
import { messagesService } from "@/services/messages";
import { useQuery } from "@tanstack/react-query";
export default function usePatientMessages(uid: string | undefined) {
  return useQuery({
    queryKey: queryKeys.messages.mine(uid),
    queryFn: messagesService.mine,
    select: (response) => response.msg,
    enabled: !!uid,
  });
}
