export interface ProfileField {
  id: string;
  title: string;
  type: string;
  options?: string[];
}
export const primaryFields: ProfileField[] = [
  { id: "name", title: "Full Name:", type: "text" },
  { id: "mobile", title: "Phone:", type: "text" },
  { id: "date", title: "Birthday:", type: "date" },
];
export const secondaryFields: ProfileField[] = [
  {
    id: "gender",
    title: "Gender:",
    type: "select",
    options: ["Male", "Female"],
  },
  { id: "email", title: "Email:", type: "text" },
  { id: "address", title: "Address:", type: "text" },
];
