import { Input } from "@/components/ui/Input";
import type useAppointmentsPickItems from "@/hooks/useAppointmentsPickItems";
import { formAppointment, FormItem } from "@/types/adminTypes";
export type AppointmentsPickItemsViewProps = Parameters<
  typeof useAppointmentsPickItems
>[0] &
  ReturnType<typeof useAppointmentsPickItems>;
export default function AppointmentsPickItemsView({
  formData,
  handleFieldChange,
}: AppointmentsPickItemsViewProps) {
  const Items: FormItem<formAppointment, keyof formAppointment>[] = [
    {
      key: "message",
      text: "Notes",
      item: (inputData: string, handleChange) => (
        <Input
          id="message"
          onChange={handleChange}
          value={inputData}
          className="bg-gray-100 border-none"
          type="text"
          placeholder="Message"
        />
      ),
    },
  ];
  return (
    <>
      {Items?.map((item, i) => (
        <div
          key={i}
          className="flex flex-col items-stretch gap-2 py-3 sm:flex-row sm:items-center sm:gap-4 sm:justify-between"
        >
          <label htmlFor={String(item.key)} className="text-sm text-gray-700">
            {item.text}
          </label>
          <div className="min-w-0 flex-1 sm:max-w-[400px]">
            {item.item(formData[item.key] || "", handleFieldChange)}
          </div>
        </div>
      ))}
    </>
  );
}
