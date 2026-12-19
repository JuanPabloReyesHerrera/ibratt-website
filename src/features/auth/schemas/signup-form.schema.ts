// Schema del formulario de registro (solo cliente).
// react-phone-number-input trae componentes de React, por eso no se importa en
// auth.schemas.ts, que también usan las server actions.
import { isValidPhoneNumber } from "react-phone-number-input";
import { signupSchema } from "./auth.schemas";

export const signupFormSchema = signupSchema.refine(
  (data) => isValidPhoneNumber(data.phone),
  { message: "Invalid phone number", path: ["phone"] },
);
