import "server-only";
import { requestDjango, type RequestOptions } from "./client";
import { toApiError } from "./errors";

/**
 * Appelle l'API REST TravelHub. Lance une ApiError en cas d'échec ;
 * redirige si la session est refusée (401).
 *
 * @param path chemin après /api, avec la barre finale exigée par Django : "/voyage/"
 */
export async function apiFetch<T>(path: string, options?: RequestOptions): Promise<T> {
  const { ok, status, data } = await requestDjango(`/api${path}`, options);
  if (!ok) throw toApiError(status, data);
  return data as T;
}
