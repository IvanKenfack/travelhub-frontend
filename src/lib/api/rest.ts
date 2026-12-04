import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE } from "@/lib/auth/constants";
import { ApiError, toApiError } from "./errors";

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

/**
 * Appelle l'API REST TravelHub avec le jeton de l'utilisateur connecté.
 * Lance une ApiError en cas d'échec ; redirige si la session est refusée (401).
 *
 * @param path chemin après /api, avec la barre finale exigée par Django : "/voyage/"
 */
export async function apiFetch<T>(path: string, { method = "GET", body }: ApiOptions = {}): Promise<T> {
  const apiUrl = process.env.TRAVELHUB_API_URL;
  if (!apiUrl) throw new ApiError(0, "Configuration manquante : TRAVELHUB_API_URL.");

  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let response: Response;
  let text: string;
  try {
    response = await fetch(`${apiUrl}/api${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store", // données personnelles : jamais partagées entre utilisateurs
      signal: AbortSignal.timeout(30_000),
    });
    text = await response.text();
  } catch {
    throw new ApiError(0, "Impossible de joindre le serveur TravelHub. Réessayez plus tard.");
  }

  // Hors du try/catch : redirect() fonctionne en lançant une exception
  if (response.status === 401) redirect("/session-expired");

  let data: unknown;
  try {
    data = text ? JSON.parse(text) : undefined; // un DELETE (204) n'a pas de contenu
  } catch {
    if (response.ok) throw new ApiError(response.status, "Réponse illisible du serveur TravelHub.");
  }

  if (!response.ok) throw toApiError(response.status, data);
  return data as T;
}
