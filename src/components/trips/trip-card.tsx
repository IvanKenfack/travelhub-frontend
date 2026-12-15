import Link from "next/link";
import { Calendar, Clock, MapPin, Wallet } from "lucide-react";
import { daysBetween, formatDateRange, formatMoney, plural } from "@/lib/format";
import type { TripItem } from "@/lib/trips";
import { StatusBadge } from "./status-badge";
import { TripCover } from "./trip-cover";
import { TripMenu } from "./trip-menu";

const MAX_CITIES = 3;

export function TripCard({ trip }: { trip: TripItem }) {
  const { details } = trip;
  const days = daysBetween(trip.dateDebut, trip.dateFin) + 1;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
      <TripCover tripId={trip.id_voyage} image={trip.cover} sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw" mountains className="h-[150px]">
        <div className="flex h-full flex-col justify-between p-3 text-white">
          <StatusBadge statut={trip.statut} />
          <p className="flex items-center gap-2 text-[13px] font-semibold">
            <Calendar className="size-3.5" />
            {formatDateRange(trip.dateDebut, trip.dateFin)}
          </p>
        </div>
      </TripCover>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="line-clamp-2 text-[15px] font-semibold break-words">
          {/* after:inset-0 : toute la carte est cliquable, avec un seul lien pour les lecteurs d'écran */}
          <Link href={`/voyages/${trip.id_voyage}`} className="outline-none after:absolute after:inset-0">
            {trip.titre}
          </Link>
        </h2>

        {details && details.cities.length > 0 && (
          <ul aria-label="Destinations" className="flex flex-wrap gap-1.5">
            {details.cities.slice(0, MAX_CITIES).map((city, i) => (
              <li key={i} className="flex max-w-full items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-slate-600">
                <MapPin className="size-3 shrink-0" />
                <span className="truncate">{city}</span>
              </li>
            ))}
            {details.cities.length > MAX_CITIES && (
              <li className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-slate-600">
                +{details.cities.length - MAX_CITIES}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
          {details && (
            <>
              <span className="flex items-center gap-1.5"><Calendar className="size-3.5" />{plural(details.activities, "activité")}</span>
              <span className="flex items-center gap-1.5"><Wallet className="size-3.5" />{formatMoney(details.cost)}</span>
            </>
          )}
          <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{plural(days, "jour")}</span>
        </div>
      </div>

      {trip.canEdit && (
        <div className="absolute top-3 right-3">
          <TripMenu tripId={trip.id_voyage} titre={trip.titre} />
        </div>
      )}
    </article>
  );
}
