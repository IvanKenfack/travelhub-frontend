// Pour la validation des formulaires d'authentification (connexion et inscription), on utilise la bibliothèque Zod pour définir les schémas de validation. Le code ci-dessous inclut les définitions des schémas, les types associés, ainsi que des fonctions utilitaires pour valider les entrées et lire les données des formulaires.
import { z } from "zod";

type FieldErrors<T> = Partial<Record<keyof T, string>>;

function validateWith<T>(schema: z.ZodType<T>, input: unknown):
  | { data: T; errors: null }
  | { data: null; errors: FieldErrors<T> } {
  const result = schema.safeParse(input);
  if (result.success) return { data: result.data, errors: null };

  const errors: FieldErrors<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof T | undefined;
    if (key !== undefined && !errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}

/* ---------- Connexion ---------- */

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, { message: "Entrez votre nom d'utilisateur." }),
  password: z.string().min(1, { message: "Entrez votre mot de passe." }),
  remember: z.boolean(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type LoginFieldErrors = FieldErrors<LoginInput>;
export const validateLogin = (input: unknown) => validateWith(loginSchema, input);

/* ---------- Inscription ---------- */

export const registerSchema = z.object({
  firstName: z.string().trim().max(150, { message: "150 caractères maximum." }),
  lastName: z.string().trim().max(150, { message: "150 caractères maximum." }),
  username: z
    .string()
    .trim()
    .min(3, { message: "3 caractères minimum." })
    .max(150, { message: "150 caractères maximum." })
    .regex(/^[\w.@+-]+$/, { message: "Lettres, chiffres et @ . + - _ seulement." }),
  email: z.string().trim().email({ message: "Adresse courriel invalide." }),
  password: z
    .string()
    .min(8, { message: "8 caractères minimum." })
    .regex(/\d/, { message: "Le mot de passe doit contenir au moins un chiffre." }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type RegisterFieldErrors = FieldErrors<RegisterInput>;
export const validateRegister = (input: unknown) => validateWith(registerSchema, input);

export function readRegisterForm(fd: FormData) {
  const get = (key: string) => String(fd.get(key) ?? "");
  return {
    firstName: get("firstName"),
    lastName: get("lastName"),
    username: get("username"),
    email: get("email"),
    password: get("password"),
  };
}

/* ---------- Force du mot de passe ---------- */

export function getPasswordStrength(password: string): { score: number; label: string } {
  if (!password) return { score: 0, label: "—" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/\d/.test(password)) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score++;
  score = Math.max(1, score);
  return { score, label: ["—", "faible", "moyenne", "bonne", "forte"][score] };
}