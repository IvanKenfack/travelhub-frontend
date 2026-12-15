"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createDestination, deleteDestination, updateDestination } from "@/lib/api/destinations";
import { ApiError } from "@/lib/api/errors";
import { getTrip } from "@/lib/api/trips";
import { validateDestination } from "@/lib/validation/destination";

export interface DestinationFormState {
  errors: Record<string, string>;
  message?: string;
  values?: Record<string, string>;
}


export interface DestinationTarget {
  tripId: string;
  destinationId?: string;
}

/** Créer / modifier une destination */
export async function saveDestinationAction(
  target: DestinationTarget,
  _previous: DestinationFormState,
  formData: FormData,
): Promise<DestinationFormState> {
  const values = {
    ville: String(formData.get("ville") ?? ""),
    pays: String(formData.get("pays") ?? ""),
    dateArrivee: String(formData.get("dateArrivee") ?? ""),
    dateDepart: String(formData.get("dateDepart") ?? ""),
  };

  let destinationId = target.destinationId;
  try {
    // Dates du voyage relues côté serveur : celles du navigateur ne sont pas fiables
    const { dateDebut, dateFin } = await getTrip(target.tripId);
    const { data, errors } = validateDestination(values, { dateDebut, dateFin });
    if (!data) return { errors, values };

    if (destinationId) {
      await updateDestination(destinationId, data); // mutation modifierDestination
    } else {
      destinationId = (await createDestination(target.tripId, data)).idDestination; // creerDestination
    }
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { errors: error.fieldErrors, message: error.message, values };
  }

  revalidatePath(`/voyages/${target.tripId}`, "layout"); // le voyage et toutes ses sous-pages
  redirect(`/voyages/${target.tripId}/destinations/${destinationId}`);
}

/** Supprimer une destination , puis revenir au voyage */
export async function deleteDestinationAction(target: Required<DestinationTarget>): Promise<{ error?: string }> {
  try {
    await deleteDestination(target.destinationId);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { error: error.message };
  }
  revalidatePath(`/voyages/${target.tripId}`, "layout");
  redirect(`/voyages/${target.tripId}`); 
}