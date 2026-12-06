"use client";
import useRegister from "@/hooks/useRegister";
import RegisterView from "../components/RegisterView";
export default function RegisterContainer() {
  const model = useRegister();
  return <RegisterView {...model} />;
}
