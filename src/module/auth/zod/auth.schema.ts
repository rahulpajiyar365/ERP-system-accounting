import { Role } from "../../../../prisma/generated/client";
import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(8, "Password must be at least 8 characters"),
  financialYearId: z.string().min(1).optional(),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

export const logoutSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(8),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must not exceed 128 characters")
    .regex(/[A-Z]/, "Must contain uppercase")
    .regex(/[a-z]/, "Must contain lowercase")
    .regex(/[0-9]/, "Must contain a digit")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Must contain a special character"),
});

export const createUserSchema = z.object({
  username: z.string().min(3),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must not exceed 128 characters")
    .regex(/[A-Z]/, "Must contain uppercase")
    .regex(/[a-z]/, "Must contain lowercase")
    .regex(/[0-9]/, "Must contain a digit")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Must contain a special character"),
  role: z.nativeEnum(Role),
  companyId: z.string().min(1).optional(),
  mustChangePassword: z.boolean().optional(),
});

export const resetPasswordSchema = z.object({
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must not exceed 128 characters")
    .regex(/[A-Z]/, "Must contain uppercase")
    .regex(/[a-z]/, "Must contain lowercase")
    .regex(/[0-9]/, "Must contain a digit")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Must contain a special character"),
});

export const resetPasswordParamsSchema = z.object({
  userId: z.string().min(1),
});
