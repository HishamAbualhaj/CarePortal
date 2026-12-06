"use client";
import useAppointmentsPickItems from "@/hooks/useAppointmentsPickItems";
import AppointmentsPickItemsView from "../components/AppointmentsPickItemsView";
export default function AppointmentsPickItemsContainer(
  props: Parameters<typeof useAppointmentsPickItems>[0],
) {
  const model = useAppointmentsPickItems(props);
  return <AppointmentsPickItemsView {...props} {...model} />;
}
