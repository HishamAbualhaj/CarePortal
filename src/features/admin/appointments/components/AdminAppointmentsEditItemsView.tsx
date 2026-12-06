import { Items, ItemsDoctor } from "@/features/admin/appointments/config";
import type useAdminAppointmentsEditItems from "@/hooks/useAdminAppointmentsEditItems";
export type AdminAppointmentsEditItemsViewProps = Parameters<
  typeof useAdminAppointmentsEditItems
>[0] &
  ReturnType<typeof useAdminAppointmentsEditItems>;
export default function AdminAppointmentsEditItemsView({
  doctorData,
  user_data,
  formData,
  handleFieldChange,
}: AdminAppointmentsEditItemsViewProps) {
  return (
    <>
      {user_data.role === "doctor"
        ? ItemsDoctor?.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-stretch gap-2 py-3 sm:flex-row sm:items-center sm:gap-4 sm:justify-between"
            >
              <label
                htmlFor={String(item.key)}
                className="text-sm text-gray-700"
              >
                {item.text}
              </label>
              <div className="min-w-0 flex-1 sm:max-w-[400px]">
                {item.item(formData[item.key] || "", handleFieldChange)}
              </div>
            </div>
          ))
        : Items?.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-stretch gap-2 py-3 sm:flex-row sm:items-center sm:gap-4 sm:justify-between"
            >
              <label
                htmlFor={String(item.key)}
                className="text-sm text-gray-700"
              >
                {item.text}
              </label>
              <div className="min-w-0 flex-1 sm:max-w-[400px]">
                {item.item(
                  formData[item.key] || "",
                  handleFieldChange,
                  doctorData,
                )}
              </div>
            </div>
          ))}
    </>
  );
}
