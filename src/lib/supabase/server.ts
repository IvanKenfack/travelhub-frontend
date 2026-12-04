import "server-only";
import { createClient } from "@supabase/supabase-js";
import { ApiError } from "@/lib/api/errors";

export const BUCKET = "trip-images";

/**
 * Client réservé au serveur : sa clé secrète contourne toutes les règles d'accès de Supabase.
 * Chaque appelant doit donc d'abord vérifier les droits de l'utilisateur auprès de Django.
 */
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new ApiError(0, "Configuration manquante : SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY.");

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false }, // les comptes sont gérés par Django
    // Les photos sont secondaires : si la table ne répond pas vite, la page s'affiche sans elles
    db: { retry: false, timeout: 5_000 },
    global: {
      // signal : celui du délai ci-dessus pour la table, sinon 30 s pour l'envoi d'une photo
      fetch: (input, init) =>
        fetch(input, { ...init, cache: "no-store", signal: init?.signal ?? AbortSignal.timeout(30_000) }),
    },
  });
}
