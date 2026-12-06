import type { DoctorFilters, RecordFilters } from "@/types/entities";
export const queryKeys = {
  doctors: {
    all: ["doctors"] as const,
    search: (filters: DoctorFilters) => ["doctors", "search", filters] as const,
    list: (uid: string | undefined, filters: RecordFilters) =>
      ["doctors", "list", uid, filters] as const,
  },
  users: {
    all: ["users"] as const,
    list: (uid: string | undefined, filters: RecordFilters) =>
      ["users", "list", uid, filters] as const,
  },
  news: {
    manage: (uid: string | undefined, filters: RecordFilters) =>
      ["news", "manage", uid, filters] as const,
    all: ["news"] as const,
    list: (filters: RecordFilters = {}) => ["news", "list", filters] as const,
    recent: (search: string) => ["news", "recent", search] as const,
  },
  appointments: {
    all: ["appointments"] as const,
    list: (uid: string | undefined, filters: RecordFilters = {}) =>
      ["appointments", "list", uid, filters] as const,
    booked: (uid: string | undefined) =>
      ["appointments", "booked", uid] as const,
  },
  messages: {
    all: ["messages"] as const,
    list: (uid: string | undefined, filters: RecordFilters) =>
      ["messages", "list", uid, filters] as const,
    mine: (uid: string | undefined) => ["messages", "mine", uid] as const,
  },
  contacts: {
    all: ["contacts"] as const,
    list: (uid: string | undefined, filters: RecordFilters) =>
      ["contacts", "list", uid, filters] as const,
  },
};
