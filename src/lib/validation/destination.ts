import { z } from "zod";
import { formatShortDay } from "@/lib/format";

/** Durée du voyage : les dates d'une destination doivent rester dans cet intervalle */
export interface TripPeriod {
  dateDebut: string;
  dateFin: string;
}

export const destinationSchema = z
  .object({
    ville: z.string().trim().min(1, "La ville est obligatoire.").max(100, "100 caractères maximum."),
    pays: z.string().trim().min(1, "Le pays est obligatoire.").max(100, "100 caractères maximum."),
    dateArrivee: z.string().min(1, "La date d’arrivée est obligatoire."),
    dateDepart: z.string().min(1, "La date de départ est obligatoire."),
  })
  .refine((d) => d.dateDepart >= d.dateArrivee, {
    message: "La date de départ doit être après la date d’arrivée.",
    path: ["dateDepart"], // l'erreur s'affichera sous ce champ
  });

export type DestinationFormValues = z.infer<typeof destinationSchema>;

/** Schéma complété par la durée du voyage (dates « AAAA-MM-JJ » : la comparaison de textes suffit) */
function schemaFor(period?: TripPeriod) {
  if (!period) return destinationSchema;
  const message = `Choisissez une date entre le ${formatShortDay(period.dateDebut)} et le ${formatShortDay(period.dateFin)}.`;
  const inTrip = (date: string) => !date || (date >= period.dateDebut && date <= period.dateFin);
  return destinationSchema
    .refine((d) => inTrip(d.dateArrivee), { message, path: ["dateArrivee"] })
    .refine((d) => inTrip(d.dateDepart), { message, path: ["dateDepart"] });
}

/**peut enoyer un message d'erreur par champ */
export function validateDestination(input: unknown, period?: TripPeriod) {
  const result = schemaFor(period).safeParse(input);
  if (result.success) return { data: result.data, errors: {} as Record<string, string> };

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0]);
    errors[field] ??= issue.message; // garde seulement la première erreur de chaque champ
  }
  return { data: null, errors };
}
