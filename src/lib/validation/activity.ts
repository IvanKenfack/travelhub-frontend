import { z } from "zod";

export const CATEGORIES = ["gastronomie", "sport", "tourisme"] as const;

/**controle pour qu'une activité valide */
export const activitySchema = z.object({
  nom: z.string().trim().min(1, "Le nom est obligatoire.").max(100, "100 caractères maximum."),
  description: z.string().trim().max(500, "500 caractères maximum."),
  date: z.string().min(1, "La date est obligatoire."),
  cout: z.coerce
    .number({ message: "Le coût doit être un nombre." })
    .min(0, "Le coût ne peut pas être négatif."),
  categorie: z.enum(CATEGORIES, { message: "Choisissez une catégorie." }),
});

export type ActivityFormValues = z.infer<typeof activitySchema>;

/** soit les données propres, soit un message d'erreur par champ */
export function validateActivity(input: unknown) {
  const result = activitySchema.safeParse(input);
  if (result.success) return { data: result.data, errors: {} as Record<string, string> };

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    errors[String(issue.path[0])] ??= issue.message;
  }
  return { data: null, errors };
}