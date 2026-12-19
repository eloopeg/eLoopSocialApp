import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.");

const passwordSchema = z
  .string()
  .min(1, "Password is required.")
  .min(6, "Password must contain at least 6 characters.");

const dateOfBirthSchema = z
  .string()
  .min(1, "Date of birth is required.")
  .refine((date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
    const [year, month, day] = date.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) === date;
  }, "Enter a valid date of birth.")
  .refine(
    (date) => {
      const today = new Date();
      const todayAsDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
      ].join("-");
      return date <= todayAsDate;
    },
    "Date of birth cannot be in the future.",
  );

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .min(2, "Name must contain at least 2 characters.")
      .max(50, "Name cannot be longer than 50 characters."),
    username: z
      .string()
      .trim()
      .min(1, "Username is required.")
      .min(3, "Username must contain at least 3 characters.")
      .max(30, "Username cannot be longer than 30 characters.")
      .regex(
        /^[a-zA-Z0-9._]+$/,
        "Username can only contain letters, numbers, dots, and underscores.",
      ),
    email: emailSchema,
    dateOfBirth: dateOfBirthSchema,
    gender: z
      .string()
      .min(1, "Please select a gender.")
      .refine(
        (gender): boolean => gender === "male" || gender === "female",
        "Please select a valid gender.",
      ),
    password: passwordSchema,
    rePassword: z.string().min(1, "Please confirm your password."),
  })
  .refine(
    ({ password, rePassword }) =>
      !password || !rePassword || password === rePassword,
    {
      message: "Passwords do not match.",
      path: ["rePassword"],
    },
  );

export type registerSchemaType = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export type loginSchemaType = z.infer<typeof loginSchema>;
