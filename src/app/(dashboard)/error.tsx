"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared/error-state";

// En production, Next.js masque le message des erreurs serveur : on affiche un texte général
export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="Impossible de charger cette page"
      description="Le serveur TravelHub ne répond pas correctement. Vérifiez votre connexion, puis réessayez."
      onRetry={retry}
    />
  );
}
