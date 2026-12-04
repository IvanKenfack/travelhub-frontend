import { z } from "zod";
import { STATUTS } from "@/lib/trips";
import type { VoyageInput } from "@/types/voyage";
import { validateWith, type FieldErrors } from "./validate";

export const TITRE_MAX = 200;
export const DESCRIPTION_MAX = 400;

const tripSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(1, { message: "Le titre est obligatoire." })
    .max(TITRE_MAX, { message: `${TITRE_MAX} caractères maximum.` }),
  description: z
    .string()
    .trim()
    .min(1, { message: "La description est obligatoire." })
    .max(DESCRIPTION_MAX, { message: `${DESCRIPTION_MAX} caractères maximum.` }),
  dateDebut: z.iso.date({ message: "Entrez une date de départ valide." }),
  dateFin: z.iso.date({ message: "Entrez une date de retour valide." }),
  statut: z.enum(STATUTS, { message: "Choisissez un statut." }),
});

export type TripFieldErrors = FieldErrors<VoyageInput>;

export function readTripForm(fd: FormData) {
  const get = (key: string) => String(fd.get(key) ?? "");
  return {
    titre: get("titre"),
    // Les navigateurs envoient les sauts de ligne en « \r\n », ce qui fausserait la longueur
    description: get("description").replace(/\r\n/g, "\n"),
    dateDebut: get("dateDebut"),
    dateFin: get("dateFin"),
    statut: get("statut"),
  };
}

export function validateTrip(
  input: ReturnType<typeof readTripForm>,
): { data: VoyageInput; errors: null } | { data: null; errors: TripFieldErrors } {
  const result = validateWith<VoyageInput>(tripSchema, input);
  const errors: TripFieldErrors = result.errors ?? {};

  // L'API REST ne compare pas les dates. Vérifié à part pour s'afficher en même temps
  // que les autres erreurs ; le format AAAA-MM-JJ se compare comme du texte.
  if (!errors.dateDebut && !errors.dateFin && input.dateFin < input.dateDebut) {
    return { data: null, errors: { ...errors, dateFin: "La date de retour ne peut pas précéder la date de départ." } };
  }
  return result;
}
