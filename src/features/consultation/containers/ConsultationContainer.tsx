"use client";
import useConsultation from "@/hooks/useConsultation";
import ConsultationView from "../components/ConsultationView";
export default function ConsultationContainer() {
  const model = useConsultation();
  return <ConsultationView {...model} />;
}
