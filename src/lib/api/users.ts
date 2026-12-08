import "server-only";
import { cache } from "react";
import type { Utilisateur } from "@/types/utilisateur";
import { ApiError } from "./errors";
import { gqlFetch } from "./graphql";
import { apiFetch } from "./rest";

export interface UtilisateurInput {
  username: string;
  nom: string;
  email: string;
  password?: string;
}

/** L'utilisateur connecté */
export const getMe = cache(async () => {
  const { moi } = await gqlFetch<{ moi: Utilisateur }>(`query Moi { moi { idUtilisateur username nom email } }`);
  return moi;
});

/** PATCH : Django ne laisse modifier que son propre compte (404 sinon) */
export function updateUser(id: number | string, input: Partial<UtilisateurInput>) {
  return apiFetch<{ id_utilisateur: number }>(`/utilisateur/${encodeURIComponent(id)}/`, {
    method: "PATCH",
    body: input,
  });
}

/**
 * Django ne demande pas l'ancien mot de passe pour en définir un nouveau :
 * on le vérifie en demandant un jeton avec.
 */
export async function checkPassword(username: string, password: string): Promise<boolean> {
  const apiUrl = process.env.TRAVELHUB_API_URL;
  if (!apiUrl) throw new ApiError(0, "Configuration manquante : TRAVELHUB_API_URL.");

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new ApiError(0, "Impossible de joindre le serveur TravelHub. Réessayez plus tard.");
  }
  if (response.ok) return true;
  if (response.status === 400 || response.status === 401) return false;
  throw new ApiError(response.status, `Erreur du serveur (${response.status}). Réessayez plus tard.`);
}
