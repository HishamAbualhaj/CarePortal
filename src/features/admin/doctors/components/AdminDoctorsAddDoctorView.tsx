import { Input, Select, Textarea } from "@/components/ui/Input";
import { doctorFilters } from "@/features/doctors/config";
import type useAdminDoctorsAddDoctor from "@/hooks/useAdminDoctorsAddDoctor";
import { FormItem, formDoctor } from "@/types/adminTypes";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
const specializations = doctorFilters.find(
  (field) => field.id === "speciality",
)!.options;
const countries = doctorFilters.find(
  (field) => field.id === "country",
)!.options;
export type AdminDoctorsAddDoctorViewProps = Parameters<
  typeof useAdminDoctorsAddDoctor
>[0] &
  ReturnType<typeof useAdminDoctorsAddDoctor>;
export default function AdminDoctorsAddDoctorView({
  formData,
  handleFieldChange,
  tempImageUrl,
}: AdminDoctorsAddDoctorViewProps) {
  const items: FormItem<formDoctor, keyof formDoctor>[] = [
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
              alt="dcotor profile"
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
      key: "password",
      text: "Password",
      item: (inputData: string, handleChange) => (
        <Input
          id="password"
          className="border-gray-300 bg-white"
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
          className="border-gray-300 bg-white"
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
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Mobile"
          value={inputData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: "specialization",
      text: "specialization",
      item: (inputData: string, handleChange) => (
        <Select
          id="specialization"
          className="border-gray-300 bg-white"
          value={inputData}
          onChange={handleChange}
        >
          <option value="">Select specialization</option>
          {specializations.map((item, i) => (
            <option key={i} value={item}>
              {item}
            </option>
          ))}
        </Select>
      ),
    },
    {
      key: "yearsofexperience",
      text: "Years of Experience",
      item: (inputData: string, handleChange) => (
        <Input
          id="yearsofexperience"
          className="border-gray-300 bg-white"
          type="number"
          placeholder="Years of Experience"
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
          value={inputData}
          onChange={handleChange}
          className="border-gray-300 bg-white"
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </Select>
      ),
    },
    {
      key: "city",
      text: "City",
      item: (inputData: string, handleChange) => (
        <Select
          id="city"
          className="border-gray-300 bg-white"
          value={inputData}
          onChange={handleChange}
        >
          <option value="">Select city</option>
          {countries.map((item, i) => (
            <option key={i} value={item}>
              {item}
            </option>
          ))}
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
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
    {
      key: "country_graduation",
      text: "Country of graduation",
      item: (inputData: string, handleChange) => (
        <Input
          id="country_graduation"
          className="border-gray-300 bg-white"
          type="text"
          placeholder="Country of graduation"
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
    {
      key: "desc",
      text: "Description",
      item: (inputData: string, handleChange) => (
        <Textarea
          id="desc"
          placeholder="Description"
          className="border-gray-300 bg-white"
          onChange={handleChange}
          value={inputData}
        />
      ),
    },
  ];
  return (
    <>
      {items?.map((item, i) => (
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
