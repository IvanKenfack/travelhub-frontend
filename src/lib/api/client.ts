import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE } from "@/lib/auth/constants";
import { ApiError } from "./errors";

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

/**
 * Envoie une requête à Django avec le jeton de l'utilisateur connecté.
 * Partagé par rest.ts et graphql.ts, qui interprètent chacun la réponse.
 */
export async function requestDjango(path: string, { method = "GET", body }: RequestOptions = {}) {
  // En premier : indique à Next.js que la page dépend de l'utilisateur, donc de ne pas
  // la générer pendant le build (qui échouerait sans TRAVELHUB_API_URL)
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;

  const apiUrl = process.env.TRAVELHUB_API_URL;
  if (!apiUrl) throw new ApiError(0, "Configuration manquante : TRAVELHUB_API_URL.");

  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let response: Response;
  let text: string;
  try {
    response = await fetch(`${apiUrl}${path}`, {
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
  return { ok: response.ok, status: response.status, data };
}
