import { z } from "zod"

export const registerSchema = z.object({

  userId: z
    .string()
    .min(5, "User ID must be at least 5 characters")
    .max(21, "User ID cannot exceed 21 characters")
    .regex(/^@[a-zA-Z0-9_]+$/, "User ID must start with @ and contain only letters, numbers or _"),

  displayName: z
    .string()
    .min(2, "Display name must be at least 2 characters")
    .max(50, "Display name cannot exceed 50 characters"),

  email: z
    .string()
    .email("Enter a valid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[0-9]/, "Password must contain a number")

})