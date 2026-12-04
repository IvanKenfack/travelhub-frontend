import "server-only";
import { redirect } from "next/navigation";
import { requestDjango } from "./client";
import { ApiError, toApiError } from "./errors";

interface GraphQLResponse<T> {
  data?: T | null;
  errors?: { message: string }[];
}

/**
 * Exécute une query ou une mutation GraphQL. Lance une ApiError en cas d'échec.
 *
 * GraphQL répond souvent 200 même en cas d'erreur : il faut lire le champ « errors ».
 */
export async function gqlFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const { ok, status, data } = await requestDjango("/graphql/", {
    method: "POST",
    body: { query, variables },
  });
  const result = data as GraphQLResponse<T> | undefined;

  const message = result?.errors?.[0]?.message;
  // Jeton refusé : contrairement à REST, Django ne renvoie pas de 401 ici
  if (message === "Authentification requise.") redirect("/session-expired");
  // « Voyage introuvable. », « Destination introuvable. »… : équivalent d'un 404 en REST
  if (message) throw new ApiError(message.endsWith("introuvable.") ? 404 : 400, message);
  if (!ok) throw toApiError(status, undefined);
  if (!result?.data) throw new ApiError(status, "Réponse illisible du serveur TravelHub.");
  return result.data;
}
