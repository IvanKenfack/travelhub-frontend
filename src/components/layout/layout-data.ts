import "server-only";
import { getDashboard } from "@/lib/api/dashboard";
import { ApiError } from "@/lib/api/errors";

/**
 * Le layout reste utilisable si l'API est en panne : error.tsx n'attrape pas les erreurs
 * de son propre layout. C'est la page qui affiche l'erreur.
 */
export async function getLayoutData() {
  try {
    return await getDashboard();
  } catch (error) {
    if (error instanceof ApiError) return null;
    throw error; // laisse passer redirect()
  }
}
