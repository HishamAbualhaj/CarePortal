"use client";
import useLogin from "@/hooks/useLogin";
import LoginView from "../components/LoginView";
export default function LoginContainer() {
  const model = useLogin();
  return <LoginView {...model} />;
}
