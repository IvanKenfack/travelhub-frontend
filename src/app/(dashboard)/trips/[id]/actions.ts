"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/errors";
import { getTripDetail } from "@/lib/api/trips";
import { addTripImage, deleteTripImages, setTripCover } from "@/lib/supabase/images";
import { detectImageType, validateImage } from "@/lib/validation/image";

interface ActionResult {
  error?: string;
}

/** Vérifie auprès de Django que l'utilisateur est propriétaire du voyage, puis exécute l'opération */
async function asOwner(tripId: number, operation: () => Promise<void>): Promise<ActionResult> {
  try {
    if (!Number.isSafeInteger(tripId)) throw new ApiError(404, "Ce voyage est introuvable.");
    const { isOwner } = await getTripDetail(String(tripId));
    if (!isOwner) throw new ApiError(403, "Seul le propriétaire du voyage peut modifier ses photos.");
    await operation();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error; // laisse passer redirect()
    return { error: error.message };
  }
  revalidatePath("/", "layout"); // la couverture apparaît aussi dans la liste et le tableau de bord
  return {};
}

export async function uploadTripImageAction(tripId: number, formData: FormData): Promise<ActionResult> {
  const file = formData.get("image");
  if (!(file instanceof File)) return { error: "Aucune image reçue." };
  const invalid = validateImage(file);
  if (invalid) return { error: invalid };

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectImageType(bytes);
  if (!type) return { error: "Ce fichier n’est pas une image JPG, PNG ou WebP valide." };

  return asOwner(tripId, () => addTripImage(tripId, bytes, type));
}

export async function setTripCoverAction(tripId: number, imageId: string): Promise<ActionResult> {
  return asOwner(tripId, () => setTripCover(tripId, imageId));
}

export async function deleteTripImageAction(tripId: number, imageId: string): Promise<ActionResult> {
  // String() : sans imageId, deleteTripImages supprimerait toutes les photos
  return asOwner(tripId, () => deleteTripImages(tripId, String(imageId)));
}
