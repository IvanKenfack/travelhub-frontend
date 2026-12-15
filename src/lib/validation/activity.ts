import { z } from "zod";
import { formatShortDay } from "@/lib/format";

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

/** Séjour de la destination : la date de l'activité doit rester dans cet intervalle */
export interface StayPeriod {
  dateArrivee: string;
  dateDepart: string;
}

/** Schéma complété par le séjour (dates « AAAA-MM-JJ » : la comparaison de textes suffit) */
function schemaFor(stay?: StayPeriod) {
  if (!stay) return activitySchema;
  return activitySchema.refine((a) => !a.date || (a.date >= stay.dateArrivee && a.date <= stay.dateDepart), {
    message: `Choisissez une date entre le ${formatShortDay(stay.dateArrivee)} et le ${formatShortDay(stay.dateDepart)}.`,
    path: ["date"],
  });
}

/** soit les données propres, soit un message d'erreur par champ */
export function validateActivity(input: unknown, stay?: StayPeriod) {
  const result = schemaFor(stay).safeParse(input);
  if (result.success) return { data: result.data, errors: {} as Record<string, string> };

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    errors[String(issue.path[0])] ??= issue.message;
  }
  return { data: null, errors };
}