import { z } from "zod";

// Validación del formulario de contacto en el servidor
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.enum([
    "licensing",
    "collaboration",
    "custom_beat",
    "mixing_mastering",
    "general",
  ]),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(),
});
