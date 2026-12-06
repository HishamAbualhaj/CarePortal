import { Input, Select } from "@/components/ui/Input";
import { formAppointment, FormItem } from "@/types/adminTypes";
export const Items: FormItem<formAppointment, keyof formAppointment>[] = [
  {
    key: "doctor_id",
    text: "Doctor",
    item: (inputData: string, handleChange, data) => (
      <Select
        id="doctor_id"
        onChange={handleChange}
        value={inputData}
        className="border-gray-300 bg-white"
      >
        <option value="">Select Doctor</option>
        {data?.map((item, i) => (
          <option key={i} value={item.id}>
            {item.name}
          </option>
        ))}
      </Select>
    ),
  },
  {
    key: "date",
    text: "Date",
    item: (inputData: string, handleChange) => (
      <Input
        id="date"
        onChange={handleChange}
        value={inputData}
        className="border-gray-300 bg-white"
        type="date"
        placeholder="Date of appointment"
      />
    ),
  },
  {
    key: "time",
    text: "Time",
    item: (inputData: string, handleChange) => (
      <Input
        id="time"
        onChange={handleChange}
        value={inputData}
        className="border-gray-300 bg-white"
        type="text"
        placeholder="Date of appointment"
      />
    ),
  },
];
export const ItemsDoctor: FormItem<formAppointment, keyof formAppointment>[] = [
  {
    key: "date",
    text: "Date",
    item: (inputData: string, handleChange) => (
      <Input
        id="date"
        onChange={handleChange}
        value={inputData}
        className="border-gray-300 bg-white"
        type="date"
        placeholder="Date of appointment"
      />
    ),
  },
  {
    key: "time",
    text: "Time",
    item: (inputData: string, handleChange) => (
      <Input
        id="time"
        onChange={handleChange}
        value={inputData}
        className="border-gray-300 bg-white"
        type="text"
        placeholder="Date of appointment"
      />
    ),
  },
];
