import { z } from "zod";
import { SERVICES } from "@/content/services";

export const SERVICE_INTEREST_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Other / Multi-Practice Mandate" },
] as const;

export const enquirySchema = z.object({
  mode: z.enum(["enquiry", "consultation"]),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name cannot exceed 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid corporate or personal email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please provide a valid telephone number.")
    .max(35, "Telephone number is too long."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please provide your organisation or company name.")
    .max(150, "Company name is too long."),
  role: z
    .string()
    .trim()
    .min(2, "Please indicate your role or title.")
    .max(120, "Role title is too long."),
  country: z
    .string()
    .trim()
    .min(2, "Please specify your country or jurisdiction.")
    .max(100),
  companySize: z.string().trim().max(60).optional().default(""),
  preferredOffice: z.enum(["abuja", "dubai", "london", "any"]).default("any"),
  areasOfInterest: z
    .array(z.string())
    .min(1, "Please select at least one area of interest."),
  preferredDate: z.string().trim().optional().default(""),
  preferredTime: z.string().trim().optional().default(""),
  message: z
    .string()
    .trim()
    .min(20, "Please summarise your objective or challenge (min 20 characters).")
    .max(3000, "Message must be under 3,000 characters."),
  consent: z.literal(true, {
    error: "You must accept the Privacy Policy to submit an enquiry.",
  }),
  website: z.string().max(0).optional().default(""), // Honeypot
  humanCheckToken: z
    .string()
    .min(1, "Please complete the verification check before submitting."),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;
