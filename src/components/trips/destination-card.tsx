import Link from "next/link";
import { Calendar, ChevronRight } from "lucide-react";
import { ActivityRow } from "@/components/activities/activity-row";
import { formatDateRange, formatShortDay, plural } from "@/lib/format";
import type { Destination } from "@/types/destination";
import { TripCover } from "./trip-cover";

/** Une étape du voyage et ses activités */
export function DestinationCard({ tripId, destination, step }: { tripId: string; destination: Destination; step: number }) {
  const activities = [...destination.Activite].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <li className="rounded-xl border bg-card shadow-xs">
      <Link
        href={`/voyages/${tripId}/destinations/${destination.idDestination}`}
        className="flex items-center gap-3 rounded-xl p-3.5 outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-4"
      >
        <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-foreground text-xs font-bold text-white">{step}</span>
        <TripCover tripId={destination.idDestination} className="size-14 shrink-0 rounded-xl sm:h-[72px] sm:w-24" />
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="truncate text-[15px] font-semibold sm:text-lg">
            {destination.ville} <span className="ml-1 text-xs font-normal sm:text-sm text-muted-foreground">{destination.pays}</span>
          </h3>
          <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <Calendar className="size-3.5 shrink-0" />
            {formatDateRange(destination.dateArrivee, destination.dateDepart)}
          </p>
          <p className="w-fit rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">{plural(activities.length, "activité")}</p>
        </div>
        <ChevronRight aria-hidden className="size-4 shrink-0" />
      </Link>
      {activities.length > 0 && (
        <ul aria-label={`Activités à ${destination.ville}`} className="mx-3.5 divide-y border-t py-3.5 text-sm">
          {activities.map((activity) => (
            <ActivityRow key={activity.idActivite} activity={activity} when={formatShortDay(activity.date)} />
          ))}
        </ul>
      )}
    </li>
  );
}
