import { z } from "zod";
const email = z.string().trim().email("Enter a valid email address.").max(254);
const name = z.string().trim().min(2, "Enter at least 2 characters.").max(100);
const password = z
  .string()
  .min(6, "Use at least 6 characters.")
  .max(128, "Use 128 characters or fewer.");
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone number.")
  .refine((value) => {
    const count = value.replace(/\D/g, "").length;
    return count >= 7 && count <= 15;
  }, "Enter a valid phone number.");
const calendarDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date.")
  .refine(
    (value) =>
      !Number.isNaN(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value,
    "Enter a valid calendar date.",
  );
const birthday = calendarDate.refine(
  (value) => value <= new Date().toISOString().slice(0, 10),
  "Enter a valid date in the past.",
);
export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password.").max(128),
});
export const profileSchema = z.object({
  name,
  mobile: phone,
  date: birthday,
  gender: z.enum(["Male", "Female"], { error: "Choose a gender." }),
  address: z.string().trim().min(2, "Enter your address.").max(300),
});
export const registrationSchema = profileSchema
  .extend({
    email,
    password,
    confirmpass: z.string().min(1, "Confirm your password."),
  })
  .refine((data) => data.password === data.confirmpass, {
    message: "Passwords do not match.",
    path: ["confirmpass"],
  });
export const registrationProfileSchema = profileSchema.extend({
  token: z.string().min(1),
  email,
});
export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim().min(2, "Enter a subject.").max(200),
  message: z.string().trim().min(5, "Enter at least 5 characters.").max(5000),
});
export const idSchema = z
  .string()
  .min(1, "A record ID is required.")
  .max(128)
  .refine((value) => !value.includes("/"), "Invalid record ID.");
export function fieldErrors(error: z.ZodError): Record<string, string> {
  return Object.fromEntries(
    error.issues.map((issue) => [
      String(issue.path[0] || "form"),
      issue.message,
    ]),
  );
}

export const accountSchema = z.object({
  name: profileSchema.shape.name,
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Use at least 6 characters.").max(128),
  date: profileSchema.shape.date,
  mobile: profileSchema.shape.mobile,
  gender: profileSchema.shape.gender,
  image_url: z.string().max(2000).optional().default(""),
  fileName: z.string().max(255).optional().default(""),
  diseases: z.string().max(1000).optional().default(""),
  specialization: z.string().max(100).optional(),
  yearsofexperience: z.union([z.string(), z.number()]).optional(),
  city: z.string().max(200).optional(),
  country_graduation: z.string().max(100).optional(),
  desc: z.string().max(5000).optional(),
});

export const adminUserEditSchema = accountSchema
  .omit({ password: true })
  .extend({ id: idSchema });
export const appointmentSchema = z.object({
  doctor_id: idSchema,
  date: calendarDate,
  time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Enter a valid time."),
  message: z.string().max(2000).optional(),
});
export const appointmentEditSchema = appointmentSchema.extend({
  id: idSchema,
  status: z.enum(["available", "booked"]),
});
export const newsSchema = z.object({
  title: z.string().trim().min(2, "Enter a title.").max(250),
  description: z
    .string()
    .trim()
    .min(5, "Enter at least 5 characters.")
    .max(50000),
  subtitle: z.string().max(1000).optional(),
  image_url: z.string().max(2000).optional(),
  fileName: z.string().max(255).optional(),
});
export const newsEditSchema = newsSchema.extend({ id: idSchema });
export const consultationSchema = z.object({
  doctor_id: idSchema,
  message: z.string().trim().min(5, "Enter at least 5 characters.").max(5000),
});
