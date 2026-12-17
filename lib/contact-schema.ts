import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  consent: z.literal(true, {
    error: "Please confirm that I may use these details to reply.",
  }),
  company: z.string().max(0, "Submission rejected.").optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export type ContactFieldName = "name" | "email" | "subject" | "message" | "consent";

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;
