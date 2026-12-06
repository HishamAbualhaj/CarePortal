"use client";
import useSidebar from "@/hooks/useSidebar";
import SidebarView from "../components/SidebarView";
export default function SidebarContainer() {
  const model = useSidebar();
  return <SidebarView {...model} />;
}
