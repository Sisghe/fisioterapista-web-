import { z } from "zod";

const emptyToUndefined = (value: unknown) => {
  if (typeof value !== "string") {
    return value;
  }
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
};

export const preferredContactEnum = z.enum(["EMAIL", "PHONE", "WHATSAPP"]);

export const appointmentRequestSchema = z
  .object({
    fullName: z
      .string({ required_error: "Inserisci il nome" })
      .trim()
      .min(1, "Inserisci il nome"),
    preferredContact: preferredContactEnum,
    email: z.preprocess(
      emptyToUndefined,
      z.string().email("Email non valida").optional()
    ),
    phone: z.preprocess(
      emptyToUndefined,
      z.string().min(6, "Telefono non valido").optional()
    ),
    serviceInterest: z.preprocess(
      emptyToUndefined,
      z.string().max(120, "Troppo lungo").optional()
    ),
    message: z
      .string({ required_error: "Inserisci un messaggio" })
      .trim()
      .min(20, "Il messaggio deve avere almeno 20 caratteri"),
    consentPrivacy: z.literal(true, {
      errorMap: () => ({ message: "Consenso privacy obbligatorio" })
    })
  })
  .superRefine((data, ctx) => {
    if (data.preferredContact === "EMAIL" && !data.email) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Email obbligatoria"
      });
    }
    if (data.preferredContact !== "EMAIL" && !data.phone) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Telefono obbligatorio"
      });
    }
    if (!data.email && !data.phone) {
      ctx.addIssue({
        code: "custom",
        path: ["preferredContact"],
        message: "Inserisci almeno un contatto"
      });
    }
  });

export type AppointmentRequestInput = z.infer<typeof appointmentRequestSchema>;
