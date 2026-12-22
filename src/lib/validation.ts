import { z } from "zod";
import {
  BUDGET_OPTIONS,
  ENQUIRY_PRIORITIES,
  ENQUIRY_STATUSES,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "./constants";

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid work or personal email address.")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .refine(
      (val) => val === "" || /^[+\d\s().-]{6,40}$/.test(val),
      "Please enter a valid phone number."
    )
    .optional()
    .default(""),
  company: z
    .string()
    .trim()
    .max(140, "Company name must be 140 characters or fewer.")
    .optional()
    .default(""),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select a hardware engineering service." }),
  }),
  budgetRange: z
    .union([z.enum(BUDGET_OPTIONS), z.literal("")])
    .optional()
    .default(""),
  timeline: z
    .union([z.enum(TIMELINE_OPTIONS), z.literal("")])
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief project subject.")
    .max(180, "Subject must be 180 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few more details about your project (min 15 characters).")
    .max(4000, "Message must be 4000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, "Username is required.")
    .max(60, "Invalid username.")
    .regex(/^[a-zA-Z0-9._-]+$/, "Invalid username characters."),
  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Invalid password."),
});

export const updateEnquirySchema = z
  .object({
    status: z.enum(ENQUIRY_STATUSES).optional(),
    priority: z.enum(ENQUIRY_PRIORITIES).optional(),
  })
  .refine(
    (data) => data.status !== undefined || data.priority !== undefined,
    { message: "No fields provided to update." }
  );

export const createNoteSchema = z.object({
  noteText: z
    .string()
    .trim()
    .min(2, "Note must be at least 2 characters.")
    .max(2000, "Note must be 2000 characters or fewer."),
});

export const listEnquiriesQuerySchema = z.object({
  status: z.enum(["all", ...ENQUIRY_STATUSES]).optional().default("all"),
  priority: z.enum(["all", ...ENQUIRY_PRIORITIES]).optional().default("all"),
  service: z.string().trim().max(120).optional().default("all"),
  search: z.string().trim().max(120).optional().default(""),
  page: z.coerce.number().int().min(1).max(10_000).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  sort: z
    .enum(["newest", "oldest", "priority", "updated"])
    .optional()
    .default("newest"),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateEnquiryInput = z.infer<typeof updateEnquirySchema>;
