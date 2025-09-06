import { z } from "zod";
import { PAGINATION, VALIDATION } from "@/utils/constant";

export const emailSchema = z.string().min(1, "Email is required").email("Please enter a valid email address");

export const passwordSchema = z
    .string()
    .min(VALIDATION.PASSWORD_MIN_LENGTH, "Password must be at least 8 characters")
    .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
    );

export const urlSchema = z.string().url("Please enter a valid URL").optional().or(z.literal(""));

export const phoneSchema = z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number")
    .optional();

export const slugSchema = z
    .string()
    .min(1, "Slug is required")
    .max(VALIDATION.SLUG_MAX_LENGTH, "Slug must be less than 100 characters")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers, and hyphens");

// Pagination schema
export const paginationSchema = z.object({
    page: z.coerce.number().min(1).default(1),
    limit: z.coerce.number().min(1).max(PAGINATION.MAX_LIMIT).default(PAGINATION.DEFAULT_LIMIT),
    sortBy: z.string().optional(),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

// Export types
export type PaginationInput = z.infer<typeof paginationSchema>;
