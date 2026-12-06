export const fields = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email address", type: "email", autoComplete: "email" },
  { id: "mobile", label: "Phone number", type: "tel", autoComplete: "tel" },
  { id: "date", label: "Date of birth", type: "date", autoComplete: "bday" },
  { id: "gender", label: "Gender", type: "select", autoComplete: "sex" },
  {
    id: "address",
    label: "Address",
    type: "text",
    autoComplete: "street-address",
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
  },
  {
    id: "confirmpass",
    label: "Confirm password",
    type: "password",
    autoComplete: "new-password",
  },
] as const;
