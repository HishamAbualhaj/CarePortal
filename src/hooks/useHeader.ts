"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import useSession from "./useSession";
export default function useHeader() {
  const pathname = usePathname();
  const auth = useSession();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;
  return {
    pathname,
    auth,
    isOpen,
    closeMenu: () => setOpenPath(null),
    toggleMenu: () => setOpenPath(isOpen ? null : pathname),
  };
}
