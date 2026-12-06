import ImageUpload from "@/components/ui/ImageUpload";
import { Input, Select } from "@/components/ui/Input";
import type useAdminUsersEditItems from "@/hooks/useAdminUsersEditItems";
import { formUser as formData, FormItem } from "@/types/adminTypes";
export type AdminUsersEditItemsViewProps = Parameters<
  typeof useAdminUsersEditItems
>[0] &
  ReturnType<typeof useAdminUsersEditItems>;
export default function AdminUsersEditItemsView({
  formData,
  handleFieldChange,
  tempImageUrl,
}: AdminUsersEditItemsViewProps) {
  const itemsArr: FormItem<formData, keyof formData>[] = [
    {
      key: "image_url",
      text: "Image",
      item: (inputData: string, handleChange) => (
        <ImageUpload
          id="image_url"
          src={tempImageUrl || inputData}
          fileName={formData.fileName}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "name",
      text: "Name",
      item: (inputData: string, handleChange) => (
        <Input
          id="name"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Name"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "email",
      text: "Email",
      item: (inputData: string, handleChange) => (
        <Input
          id="email"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Email"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "mobile",
      text: "Mobile",
      item: (inputData: string, handleChange) => (
        <Input
          id="mobile"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Mobile"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "gender",
      text: "Gender",
      item: (inputData: string, handleChange) => (
        <Select
          id="gender"
          className="border-gray-300 bg-white"
          value={inputData}
          onChange={handleChange}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </Select>
      ),
    },
    {
      key: "status",
      text: "Status",
      item: (inputData: string, handleChange) => (
        <Select
          id="status"
          className="border-gray-300 bg-white"
          value={inputData}
          onChange={handleChange}
        >
          <option value="Sick">Sick</option>
          <option value="Good">Good</option>
        </Select>
      ),
    },
    {
      key: "date",
      text: "Birthday",
      item: (inputData: string, handleChange) => (
        <Input
          id="date"
          className="border-gray-300 bg-white"
          type="date"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "diseases",
      text: "Diseases",
      item: (inputData: string, handleChange) => (
        <Select
          id="diseases"
          className="border-gray-300 bg-white"
          value={inputData}
          onChange={handleChange}
        >
          <option value="d1">Disease 1</option>
          <option value="d2">Disease 2</option>
        </Select>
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
