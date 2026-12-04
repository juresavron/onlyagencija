import { z } from "zod";
import { MARKET_IDS } from "./markets";

export const APPLICATION_MARKETS = MARKET_IDS;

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
    market: z.enum(APPLICATION_MARKETS, {
      errorMap: () => ({ message: "Choose one of the listed countries." }),
    }),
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
