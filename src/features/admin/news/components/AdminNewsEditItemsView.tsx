import { Input, Textarea } from "@/components/ui/Input";
import type useAdminNewsEditItems from "@/hooks/useAdminNewsEditItems";
import { FormItem, formNews } from "@/types/adminTypes";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
export type AdminNewsEditItemsViewProps = Parameters<
  typeof useAdminNewsEditItems
>[0] &
  ReturnType<typeof useAdminNewsEditItems>;
export default function AdminNewsEditItemsView({
  formData,
  handleFieldChange,
  tempImageUrl,
}: AdminNewsEditItemsViewProps) {
  const itemsArr: FormItem<formNews, keyof formNews>[] = [
    {
      key: "image_url",
      text: "Image",
      item: (inputData: string, handleChange) => (
        <div className="relative">
          <Input
            id="image_url"
            className="absolute left-0 h-full w-full opacity-0"
            type="file"
            onChange={handleChange}
          />
          {tempImageUrl ? (
            <Image
              alt="news image"
              width={200}
              height={200}
              src={tempImageUrl}
            />
          ) : inputData ? (
            <Image alt="news image" width={200} height={200} src={inputData} />
          ) : (
            <FontAwesomeIcon
              className="text-8xl bg-gray-300 text-gray-400 p-4"
              icon={faUser}
            />
          )}
        </div>
      ),
    },
    {
      key: "title",
      text: "title",
      item: (inputData: string, handleChange) => (
        <Input
          id="title"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Title"
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
    {
      key: "subtitle",
      text: "subtitle",
      item: (inputData: string, handleChange) => (
        <Input
          id="subtitle"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Subtitle"
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
    {
      key: "description",
      text: "Description",
      item: (inputData: string, handleChange) => (
        <Textarea
          id="description"
          className="border-gray-300 bg-white min-h-[250px]"
          placeholder="Description"
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
  ];
  return (
    <>
      {itemsArr?.map((item, i) => (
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
