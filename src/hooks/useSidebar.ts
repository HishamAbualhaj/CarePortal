"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import useSession from "./useSession";
export default function useSidebar() {
  const pathname = usePathname();
  const session = useSession();
  const [isTranslate, setIsTranslate] = useState(false);
  const [minimize, setMinimize] = useState(false);
  return {
    adminRoute: "/admin",
    pathname,
    isTranslate,
    minimize,
    role: session.user?.role || "",
    toggleNavigation: () => setIsTranslate((value) => !value),
    toggleMinimized: () => setMinimize((value) => !value),
  };
}
