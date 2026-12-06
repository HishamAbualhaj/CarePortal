import { Input, Select } from "@/components/ui/Input";
import type useAdminUsersAddItems from "@/hooks/useAdminUsersAddItems";
import { formUser as formData, FormItem } from "@/types/adminTypes";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
export type AdminUsersAddItemsViewProps = Parameters<
  typeof useAdminUsersAddItems
>[0] &
  ReturnType<typeof useAdminUsersAddItems>;
export default function AdminUsersAddItemsView({
  formData,
  handleFieldChange,
  tempImageUrl,
}: AdminUsersAddItemsViewProps) {
  const itemsArr: FormItem<formData, keyof formData>[] = [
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
              alt="user profile"
              width={200}
              height={200}
              src={tempImageUrl}
            />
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
      key: "name",
      text: "Name",
      item: (inputData: string, handleChange) => (
        <Input
          id="name"
          className="bg-gray-100 border-none"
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
          className="bg-gray-100 border-none"
          type="text"
          placeholder="Email"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "password",
      text: "Password",
      item: (inputData: string, handleChange) => (
        <Input
          id="password"
          className="bg-gray-100 border-none"
          type="password"
          placeholder="Password"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "confirmPassword",
      text: "Confirm Password",
      item: (inputData: string, handleChange) => (
        <Input
          id="confirmPassword"
          className="bg-gray-100 border-none"
          type="password"
          placeholder="Confirm password"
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
          className="bg-gray-100 border-none"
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
          className="bg-gray-100 border-none"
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
          className="bg-gray-100 border-none"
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
          className="bg-gray-100 border-none"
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
          className="bg-gray-100 border-none"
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
