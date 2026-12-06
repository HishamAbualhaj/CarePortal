"use client";
import useHeader from "@/hooks/useHeader";
import HeaderView from "../components/HeaderView";
export default function HeaderContainer() {
  const model = useHeader();
  return <HeaderView {...model} />;
}
