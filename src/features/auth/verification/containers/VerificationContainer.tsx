"use client";
import useVerification from "@/hooks/useVerification";
import VerificationView from "../components/VerificationView";
export default function VerificationContainer() {
  const model = useVerification();
  return <VerificationView {...model} />;
}
