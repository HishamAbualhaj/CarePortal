"use client";
import useLogout from "@/hooks/useLogout";
import LogoutView from "../components/LogoutView";
export default function LogoutContainer() {
  const model = useLogout();
  return <LogoutView {...model} />;
}
