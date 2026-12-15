"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createActivity, deleteActivity, updateActivity } from "@/lib/api/activities";
import { getDestinationDetail } from "@/lib/api/destinations";
import { ApiError } from "@/lib/api/errors";
import { validateActivity } from "@/lib/validation/activity";

export interface ActivityFormState {
  errors: Record<string, string>;
  message?: string;
  values?: Record<string, string>;
}

export interface ActivityTarget {
  tripId: string;
  destinationId: string;
  activityId?: string;
}

const destinationPath = (t: ActivityTarget) => `/voyages/${t.tripId}/destinations/${t.destinationId}`;

//recalcul
function refreshPages(target: ActivityTarget) {
  revalidatePath(`/voyages/${target.tripId}`); 
  revalidatePath(destinationPath(target));
}


export async function saveActivityAction(
  target: ActivityTarget,
  _previous: ActivityFormState,
  formData: FormData,
): Promise<ActivityFormState> {
  const values = {
    nom: String(formData.get("nom") ?? ""),
    description: String(formData.get("description") ?? ""),
    date: String(formData.get("date") ?? ""),
    cout: String(formData.get("cout") ?? ""),
    categorie: String(formData.get("categorie") ?? ""),
  };

  try {
    // Dates du séjour relues côté serveur : celles du navigateur ne sont pas fiables
    const { destination } = await getDestinationDetail(target.destinationId);
    const { data, errors } = validateActivity(values, destination);
    if (!data) return { errors, values };

    if (target.activityId) {
      await updateActivity(target.activityId, data); // mutation modifierActivite
    } else {
      await createActivity(target.destinationId, data); // mutation creerActivite
    }
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { errors: error.fieldErrors, message: error.message, values };
  }

  refreshPages(target);
  redirect(destinationPath(target));  
}


export async function deleteActivityAction(target: ActivityTarget): Promise<{ error?: string }> {
  if (!target.activityId) return { error: "Activité introuvable." };
  try {
    await deleteActivity(target.activityId);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { error: error.message };
  }
  refreshPages(target);
  return {};
}