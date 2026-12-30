
import { z } from "zod";

const emailSchema = z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .toLowerCase();

const passwordSchema = z
    .string()
    .min(1, "Password is required");

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(50, "Name cannot exceed 50 characters"),

    email: emailSchema,

    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(128, "Password cannot exceed 128 characters"),

    mobile: z
        .string()
        .trim()
        .optional()
        .or(z.literal("")),
}).strict();

export const loginSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
}).strict();

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
