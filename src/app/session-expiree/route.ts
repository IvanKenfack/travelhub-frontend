import { redirect } from "next/navigation";
import { clearSession } from "@/lib/auth/session";

// Destination lorsque Django répond 401 : une page ne peut pas supprimer de cookies, une route oui.
// On utilise redirect("/session-expiree"), jamais <Link> (le préchargement déconnecterait l'utilisateur).
export async function GET() {
  await clearSession();
  redirect("/connexion?expiree=1");
}
