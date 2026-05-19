import z from "zod";

export const registerUserSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export const loginUserSchema = z.object({
  email: z.email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});