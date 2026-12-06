import { Textarea } from "@/components/ui/Input";
import type useAdminMessagesEditItems from "@/hooks/useAdminMessagesEditItems";
import { FormItem, formMessage } from "@/types/adminTypes";
export type AdminMessagesEditItemsViewProps = Parameters<
  typeof useAdminMessagesEditItems
>[0] &
  ReturnType<typeof useAdminMessagesEditItems>;
export default function AdminMessagesEditItemsView({
  formData,
  handleFieldChange,
}: AdminMessagesEditItemsViewProps) {
  const Items: FormItem<formMessage, keyof formMessage>[] = [
    {
      key: "reply",
      text: "Reply",
      item: (inputData: string, handleChange) => (
        <Textarea
          id="reply"
          onChange={handleChange}
          value={inputData}
          className="border-gray-300 bg-white"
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
