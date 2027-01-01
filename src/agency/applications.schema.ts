import { z } from "zod";
import { APPLICATION_MARKETS } from "./application-context";

export { APPLICATION_MARKETS } from "./application-context";

const optionalText = <Schema extends z.ZodTypeAny>(schema: Schema) =>
  z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === "" ? undefined : value,
    schema.optional(),
  );

export const applicationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Enter your name (at least two characters).")
      .max(100, "Keep your name under 100 characters."),
    email: z
      .string()
      .trim()
      .max(254, "Enter an email address under 254 characters.")
      .email("Enter a valid email address.")
      .transform((value) => value.toLowerCase()),
    market: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z
        .enum(APPLICATION_MARKETS, {
          errorMap: () => ({ message: "Invalid application context." }),
        })
        .default("global"),
    ),
    profileUrl: optionalText(
      z
        .string()
        .trim()
        .max(2048, "Keep your profile link under 2,048 characters.")
        .url("Enter a complete profile link, starting with https://.")
        .refine(
          (value) => /^https?:\/\//i.test(value),
          "Use an http:// or https:// profile link.",
        ),
    ),
    message: optionalText(
      z.string().trim().max(2000, "Keep your message under 2,000 characters."),
    ),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Consent is required to send an application.",
      }),
    }),
  })
  .strict();

// This request is for an email conversation only. No free text, name,
// profile or photo is collected. Only the server supplies a routing label.
export const conversationSchema = applicationSchema
  .pick({ email: true, market: true, consent: true })
  .extend({
    intent: z.literal("conversation"),
    adult: z.literal(true),
  })
  .strict();

export type ApplicationInput = z.infer<typeof applicationSchema>;

/** Server-created metadata. Upload paths and image bytes are never caller fields. */
export type ApplicationPhotoMetadata = {
  id: string;
  originalName: string;
  contentType: "image/jpeg" | "image/png" | "image/webp";
  size: number;
  privatePath: string;
};

export type ApplicationRecord = ApplicationInput & {
  reference: string;
  createdAt: string;
  status: "new";
  photos?: ApplicationPhotoMetadata[];
};
