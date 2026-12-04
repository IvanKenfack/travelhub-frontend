"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/errors";
import { createTrip, deleteTrip, updateTrip } from "@/lib/api/trips";
import { deleteTripImages } from "@/lib/supabase/images";
import { readTripForm, validateTrip, type TripFieldErrors } from "@/lib/validation/trip";

export interface TripFormState {
  error?: string;
  fieldErrors?: TripFieldErrors;
  /** Présent quand l'enregistrement a réussi */
  savedId?: number;
}

/** Crée un voyage (tripId null) ou modifie un voyage existant */
export async function saveTripAction(tripId: number | null, formData: FormData): Promise<TripFormState> {
  // Revalidé ici : la validation du navigateur peut être contournée
  const { data, errors } = validateTrip(readTripForm(formData));
  if (!data) return { fieldErrors: errors };

  try {
    const trip = tripId === null ? await createTrip(data) : await updateTrip(tripId, data);
    revalidatePath("/", "layout"); // la barre latérale et le tableau de bord affichent aussi les voyages
    return { savedId: trip.id_voyage };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error; // laisse passer redirect()
    return { error: error.message, fieldErrors: error.fieldErrors };
  }
}

export async function deleteTripAction(tripId: number): Promise<{ error?: string }> {
  try {
    await deleteTrip(tripId);
    // Seulement après l'accord de Django : un 404 peut désigner le voyage d'un autre utilisateur
    await deleteTripImages(tripId).catch((error: unknown) => {
      console.error("Photos non supprimées du voyage", tripId, error);
    });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    // Déjà supprimé (autre onglet) : le résultat voulu est atteint
    if (error.status !== 404) return { error: error.message };
  }
  revalidatePath("/", "layout");
  return {};
}
