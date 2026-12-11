"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createDestination } from "@/lib/api/destinations";
import { ApiError } from "@/lib/api/errors";
import { validateDestination } from "@/lib/validation/destination";

/** pour afficher les erreurs */
export interface DestinationFormState {
  errors: Record<string, string>; // une erreur par champ
  message?: string;               // une erreur générale (serveur, permission…)
  values?: Record<string, string>; // pour reremplir le formulaire après une erreur
}

export async function createDestinationAction(
  tripId: string,
  _previous: DestinationFormState,
  formData: FormData,
): Promise<DestinationFormState> {
  // Lire les champs du formulaire 
  const values = {
    ville: String(formData.get("ville") ?? ""),
    pays: String(formData.get("pays") ?? ""),
    dateArrivee: String(formData.get("dateArrivee") ?? ""),
    dateDepart: String(formData.get("dateDepart") ?? ""),
  };

  //Valider
  const { data, errors } = validateDestination(values);
  if (!data) return { errors, values };

  //send
  let destinationId: string;
  try {
    const created = await createDestination(tripId, data);
    destinationId = created.idDestination;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { errors: error.fieldErrors, message: error.message, values };
  }

  //pour raffraichir la page
  revalidatePath(`/trips/${tripId}`);
  redirect(`/trips/${tripId}/destinations/${destinationId}`);
}