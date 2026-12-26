import { z } from "zod";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").optional(),
  username: z.string().trim().min(3).toLowerCase().optional(),
  password: z.string().min(1, "Password is required"),
}).refine((data) => data.email || data.username, {
  message: "Either email or username is required",
  path: ["email"],
});

const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, "Old password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
});

const updateAccountSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
});

export {
  registerSchema,
  loginSchema,
  changePasswordSchema,
  updateAccountSchema,
};