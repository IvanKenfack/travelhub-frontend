import "server-only";
import { ApiError } from "@/lib/api/errors";
import { IMAGE_EXTENSIONS, type ImageType } from "@/lib/validation/image";
import type { ImageVoyage } from "@/types/image";
import { BUCKET, getSupabase } from "./server";

const TABLE = "trip_images";

/** Supabase renvoie ses erreurs au lieu de les lancer */
function check(error: { message: string } | null, message: string) {
  if (!error) return;
  console.error("Supabase :", error.message); // le détail reste sur le serveur
  throw new ApiError(0, message);
}

function publicUrl(path: string): string {
  return getSupabase().storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Les photos d'un voyage, ou null si Supabase est indisponible : le voyage doit rester consultable */
export async function getTripImages(tripId: number): Promise<ImageVoyage[] | null> {
  try {
    const { data, error } = await getSupabase()
      .from(TABLE)
      .select("id, path, is_cover")
      .eq("trip_id", tripId)
      .order("created_at");
    check(error, "Photos indisponibles.");

    const rows: { id: string; path: string; is_cover: boolean }[] = data ?? [];
    // Sans choix explicite, la première photo sert de couverture
    const coverId = (rows.find((row) => row.is_cover) ?? rows[0])?.id;
    return rows.map((row) => ({ id: row.id, url: publicUrl(row.path), isCover: row.id === coverId }));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return null;
  }
}

export type TripCovers = Record<string, string>;

/** Une seule requête pour les couvertures de plusieurs voyages : { idVoyage: url } */
export async function getTripCovers(tripIds: (number | string)[]): Promise<TripCovers> {
  const covers: TripCovers = {};
  if (tripIds.length === 0) return covers;
  try {
    const { data, error } = await getSupabase()
      .from(TABLE)
      .select("trip_id, path")
      .in("trip_id", tripIds)
      .order("is_cover", { ascending: false }) // la couverture choisie d'abord, sinon la plus ancienne
      .order("created_at");
    check(error, "Photos indisponibles.");

    const rows: { trip_id: number; path: string }[] = data ?? [];
    for (const row of rows) covers[row.trip_id] ??= publicUrl(row.path);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
  }
  return covers; // vide en cas de panne : les dégradés s'affichent à la place
}

export async function getImagesByTrip(tripIds: (number | string)[]): Promise<Record<string, ImageVoyage[]> | null> {
  if (tripIds.length === 0) return {};
  try {
    const { data, error } = await getSupabase()
      .from(TABLE)
      .select("id, trip_id, path, is_cover")
      .in("trip_id", tripIds)
      .order("created_at");
    check(error, "Photos indisponibles.");

    const byTrip: Record<string, ImageVoyage[]> = {};
    const rows: { id: string; trip_id: number; path: string; is_cover: boolean }[] = data ?? [];
    for (const row of rows) {
      (byTrip[row.trip_id] ??= []).push({ id: row.id, url: publicUrl(row.path), isCover: row.is_cover });
    }
    return byTrip;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return null;
  }
}

export async function addTripImage(tripId: number, bytes: Uint8Array, type: ImageType) {
  const supabase = getSupabase();
  // Nom aléatoire : le nom d'origine pourrait être privé, invalide ou déjà pris
  const path = `${tripId}/${crypto.randomUUID()}.${IMAGE_EXTENSIONS[type]}`;

  const upload = await supabase.storage.from(BUCKET).upload(path, bytes, { contentType: type });
  check(upload.error, "L’image n’a pas pu être envoyée. Réessayez plus tard.");

  const { error } = await supabase.from(TABLE).insert({ trip_id: tripId, path });
  if (error) await supabase.storage.from(BUCKET).remove([path]); // pas de fichier sans ligne dans la table
  check(error, "L’image n’a pas pu être enregistrée. Réessayez plus tard.");
}

export async function setTripCover(tripId: number, imageId: string) {
  const table = getSupabase().from(TABLE);
  const message = "La couverture n’a pas pu être modifiée.";
  const reset = await table.update({ is_cover: false }).eq("trip_id", tripId).eq("is_cover", true);
  check(reset.error, message);
  // trip_id aussi : l'image doit appartenir au voyage dont les droits ont été vérifiés
  const { error } = await table.update({ is_cover: true }).eq("id", imageId).eq("trip_id", tripId);
  check(error, message);
}

/** Supprime une photo, ou toutes celles du voyage si imageId est absent */
export async function deleteTripImages(tripId: number, imageId?: string) {
  const supabase = getSupabase();
  let query = supabase.from(TABLE).delete().eq("trip_id", tripId);
  if (imageId !== undefined) query = query.eq("id", imageId);

  const { data, error } = await query.select("path");
  check(error, "La suppression des photos a échoué.");

  const paths = (data ?? []).map((row: { path: string }) => row.path);
  if (paths.length === 0) return;
  const removed = await supabase.storage.from(BUCKET).remove(paths);
  // La photo n'apparaît déjà plus dans l'application : inutile d'afficher une erreur
  if (removed.error) console.error("Supabase : fichiers non supprimés", paths, removed.error.message);
}
