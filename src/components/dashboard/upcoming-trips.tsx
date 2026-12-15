import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/trips/status-badge";
import { TripCover } from "@/components/trips/trip-cover";
import { daysBetween, formatDateRange, plural } from "@/lib/format";
import type { VoyageApercu } from "@/types/voyage";

const MAX_TRIPS = 4;

function departure(days: number) {
  if (days === 0) return "Départ aujourd’hui";
  if (days === 1) return "Départ demain";
  return `Dans ${days} jours`;
}

export function UpcomingTrips({ trips, covers, today }: {
  trips: VoyageApercu[];
  covers: Record<string, string>;
  today: string;
}) {
  return (
    <Card className="h-full [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="text-lg font-semibold sm:text-xl">Prochains voyages</CardTitle>
        <CardDescription className="sm:text-[15px]">Vos voyages planifiés, du plus proche au plus lointain</CardDescription>
        <CardAction>
          <Link href="/voyages" className={buttonVariants({ variant: "outline", className: "bg-card sm:h-9 sm:px-3.5 sm:text-[15px]" })}>Tout voir</Link>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2.5 sm:px-3.5">
        {trips.length === 0 ? (
          <p className="py-6 text-center text-muted-foreground sm:text-base">Aucun voyage planifié pour le moment.</p>
        ) : (
          <ul className="divide-y">
            {trips.slice(0, MAX_TRIPS).map((trip) => (
              <li key={trip.idVoyage}>
                <Link
                  href={`/voyages/${trip.idVoyage}`}
                  className="flex items-center gap-3 rounded-lg p-2.5 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <TripCover tripId={trip.idVoyage} image={covers[trip.idVoyage]} sizes="64px" className="size-14 shrink-0 sm:size-16 rounded-xl" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="line-clamp-2 font-semibold break-words sm:text-base">{trip.titre}</p>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {formatDateRange(trip.dateDebut, trip.dateFin)}
                      {" "}
                      <span className="hidden whitespace-nowrap sm:inline">· {plural(trip.Destinations.length, "destination")}</span>
                    </p>
                    <div className="sm:hidden"><StatusBadge statut={trip.statut} /></div>
                  </div>
                  <span className="hidden shrink-0 text-[15px] text-muted-foreground md:block">{departure(daysBetween(today, trip.dateDebut))}</span>
                  <div className="hidden sm:block"><StatusBadge statut={trip.statut} /></div>
                  <ChevronRight aria-hidden className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
