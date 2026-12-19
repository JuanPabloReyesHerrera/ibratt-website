"use server";

/**
 * Server action para enviar el formulario de contacto con Resend.
 *
 * Usa la API HTTP de Resend directamente (sin instalar el SDK).
 *
 * Variables de entorno (server-only):
 *   RESEND_API_KEY=re_xxxx                         ← obligatoria
 *   CONTACT_EMAIL=tu@email.com                     ← dónde recibes los mensajes
 *                                                    (por defecto siteConfig.contactEmail)
 *   CONTACT_FROM_EMAIL="IBRATT Web <web@tudominio.com>"
 *                                                  ← remitente con dominio verificado en Resend
 *                                                    (por defecto onboarding@resend.dev, que solo
 *                                                    puede enviar al correo de tu cuenta de Resend)
 */

import { siteConfig } from "@/config/site";
import type { ContactFormData, ContactFormState } from "../core/contact";
import { contactSchema } from "../core/contact.schema";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "IBRATT Web <onboarding@resend.dev>";

// Texto legible para cada asunto del formulario
const SUBJECT_LABELS: Record<ContactFormData["subject"], string> = {
  licensing: "Licensing / Beats",
  collaboration: "Collaboration",
  custom_beat: "Custom Beat Request",
  mixing_mastering: "Mixing & Mastering",
  general: "General Inquiry",
};

const SUCCESS: ContactFormState = {
  status: "success",
  message: "Message sent! I'll get back to you within 24–48 hours.",
};

export async function sendContactEmail(
  data: ContactFormData,
): Promise<ContactFormState> {
  // Validación en el servidor — no depender solo del cliente
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        "Please check the form: name, a valid email and a message of at least 10 characters.",
    };
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot lleno = bot. Se responde "éxito" para no darle pistas.
  if (website) return SUCCESS;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[sendContactEmail] Falta RESEND_API_KEY");
    return {
      status: "error",
      message:
        "The contact form isn't available right now. Reach out directly.",
    };
  }

  const subjectLabel = SUBJECT_LABELS[subject];

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? DEFAULT_FROM,
        to: [process.env.CONTACT_EMAIL ?? siteConfig.contactEmail],
        reply_to: email,
        subject: `[${subjectLabel}] — ${name}`,
        text: [
          `From: ${name} <${email}>`,
          `Subject: ${subjectLabel}`,
          "",
          message,
        ].join("\n"),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(
        `[sendContactEmail] Resend ${response.status}:`,
        detail.slice(0, 500),
      );
      return {
        status: "error",
        message: "Something went wrong. Try again or reach out directly.",
      };
    }

    return SUCCESS;
  } catch (error) {
    console.error("[sendContactEmail] Error:", error);
    return {
      status: "error",
      message: "Something went wrong. Try again or reach out directly.",
    };
  }
}
