import type { DashboardData } from "@/types/tableau-de-bord";
import type { Statut, Voyage } from "@/types/voyage";

export const STATUTS = ["programmé", "En cours", "Terminé"] as const satisfies readonly Statut[];

export const STATUT_LABELS: Record<Statut, string> = {
  programmé: "Planifié",
  "En cours": "En cours",
  Terminé: "Terminé",
};

export interface TripItem extends Voyage {
  canEdit: boolean;
  /** Photo de couverture (Supabase) */
  cover?: string;
  /** Absent si GraphQL n'a pas répondu : la carte s'affiche sans ces informations */
  details?: { cities: string[]; activities: number; cost: number };
}

/** Complète les voyages REST avec les destinations déjà chargées en GraphQL et les photos Supabase */
export function toTripItems(trips: Voyage[], dashboard: DashboardData | null, covers: Record<string, string>): TripItem[] {
  const byId = new Map(dashboard?.mesVoyages.map((t) => [Number(t.idVoyage), t]));
  return trips.map((trip) => {
    const extra = byId.get(trip.id_voyage);
    const cover = covers[trip.id_voyage];
    if (!extra) return { ...trip, cover, canEdit: true }; // Django refusera si ce n'est pas permis
    return {
      ...trip,
      cover,
      canEdit: extra.proprietaire?.idUtilisateur === dashboard?.moi.idUtilisateur,
      details: {
        cities: extra.Destinations.map((d) => d.ville),
        activities: extra.Destinations.reduce((sum, d) => sum + d.Activite.length, 0),
        cost: extra.coutTotal,
      },
    };
  });
}

export type TripSort = "recent" | "ancien" | "titre";

// « quebec » doit trouver « Québec »
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

export function searchTrips(trips: TripItem[], query: string): TripItem[] {
  const q = normalize(query);
  if (!q) return trips;
  return trips.filter((t) => [t.titre, ...(t.details?.cities ?? [])].some((text) => normalize(text).includes(q)));
}

export function sortTrips(trips: TripItem[], sort: TripSort): TripItem[] {
  return [...trips].sort((a, b) => {
    if (sort === "titre") return a.titre.localeCompare(b.titre, "fr");
    const order = a.dateDebut.localeCompare(b.dateDebut);
    return sort === "ancien" ? order : -order;
  });
}
