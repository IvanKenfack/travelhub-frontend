import type { VoyageApercu } from "@/types/voyage";
import { daysBetween } from "./format";

/** Calcule ce qu'affiche le tableau de bord. Fonction pure : facile à tester. */
export function summarizeTrips(trips: VoyageApercu[], today: string) {
  const destinations = trips.flatMap((t) => t.Destinations);
  const activities = destinations.flatMap((d) => d.Activite);

  // Le statut est choisi à la main : s'il y a plusieurs voyages « En cours »,
  // on préfère celui dont les dates comprennent aujourd'hui
  const ongoing = trips.filter((t) => t.statut === "En cours");
  const current = ongoing.find((t) => t.dateDebut <= today && today <= t.dateFin) ?? ongoing[0];

  const upcoming = trips
    .filter((t) => t.statut === "programmé" && t.dateDebut >= today)
    .sort((a, b) => a.dateDebut.localeCompare(b.dateDebut));

  const nextActivities = (current?.Destinations ?? [])
    .flatMap((d) => d.Activite.map((activity) => ({ ...activity, ville: d.ville })))
    .filter((a) => a.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    current,
    upcoming,
    nextActivities,
    stats: {
      trips: trips.length,
      destinations: destinations.length,
      countries: new Set(destinations.map((d) => d.pays.trim().toLowerCase())).size,
      activities: activities.length,
      upcomingActivities: activities.filter((a) => a.date >= today).length,
      cost: trips.reduce((sum, t) => sum + t.coutTotal, 0),
    },
  };
}

/** Jour 3 sur 8 ; undefined si aujourd'hui est hors des dates du voyage */
export function tripProgress(trip: Pick<VoyageApercu, "dateDebut" | "dateFin">, today: string) {
  if (today < trip.dateDebut || today > trip.dateFin) return undefined;
  const day = daysBetween(trip.dateDebut, today) + 1;
  const total = daysBetween(trip.dateDebut, trip.dateFin) + 1;
  return { day, total, percent: Math.round((day / total) * 100) };
}
