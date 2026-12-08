import { z } from "zod";
import { validateWith, type FieldErrors } from "./validate";

export const NOM_MAX = 100; // max_length du champ « nom » dans Django

const profileSchema = z
  .object({
    nom: z.string().trim().max(NOM_MAX, { message: `${NOM_MAX} caractères maximum.` }),
    username: z
      .string()
      .trim()
      .min(3, { message: "3 caractères minimum." })
      .max(150, { message: "150 caractères maximum." })
      .regex(/^[\w.@+-]+$/, { message: "Lettres, chiffres et @ . + - _ seulement." }),
    email: z.string().trim().email({ message: "Adresse courriel invalide." }),
    // Vides : le mot de passe ne change pas
    newPassword: z.union([
      z.literal(""),
      z
        .string()
        .min(8, { message: "8 caractères minimum." })
        .regex(/\d/, { message: "Le mot de passe doit contenir au moins un chiffre." }),
    ]),
    confirmPassword: z.string(),
    currentPassword: z.string(),
  })
  .superRefine((data, ctx) => {
    if (!data.newPassword) return;
    if (data.confirmPassword !== data.newPassword) {
      ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Les mots de passe ne correspondent pas." });
    }
    if (!data.currentPassword) {
      ctx.addIssue({ code: "custom", path: ["currentPassword"], message: "Entrez votre mot de passe actuel." });
    }
  });

export type ProfileInput = z.infer<typeof profileSchema>;
export type ProfileFieldErrors = FieldErrors<ProfileInput>;
export const validateProfile = (input: unknown) => validateWith(profileSchema, input);

export function readProfileForm(fd: FormData) {
  const get = (key: string) => String(fd.get(key) ?? "");
  return {
    nom: get("nom"),
    username: get("username"),
    email: get("email"),
    newPassword: get("newPassword"),
    confirmPassword: get("confirmPassword"),
    currentPassword: get("currentPassword"),
  };
}
