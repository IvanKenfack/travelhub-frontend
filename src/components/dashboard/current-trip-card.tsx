import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { ProgressBar } from "@/components/shared/progress-bar";
import { StatusBadge } from "@/components/trips/status-badge";
import { TripCover } from "@/components/trips/trip-cover";
import { tripProgress } from "@/lib/dashboard";
import { formatDateRange, plural } from "@/lib/format";
import type { VoyageApercu } from "@/types/voyage";

export function CurrentTripCard({ trip, cover, today }: { trip: VoyageApercu; cover?: string; today: string }) {
  const progress = tripProgress(trip, today);

  return (
    <Link href={`/voyages/${trip.idVoyage}`} className="block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <TripCover tripId={trip.idVoyage} image={cover} sizes="(min-width: 1280px) 50vw, 100vw" mountains className="h-full min-h-[200px] rounded-xl lg:min-h-[370px]">
        <div className="flex h-full min-h-[inherit] flex-col justify-between gap-8 p-4 text-white sm:p-7">
          <StatusBadge statut={trip.statut} detail={progress && `Jour ${progress.day}/${progress.total}`} />
          <div>
            <p className="hidden text-sm font-semibold tracking-wider uppercase opacity-85 xl:block">Voyage en cours</p>
            <h2 className="mt-1.5 text-[22px] font-bold tracking-tight break-words sm:text-4xl sm:leading-tight">{trip.titre}</h2>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] sm:text-base">
              <span className="flex items-center gap-2">
                <Calendar className="size-3.5 sm:size-4" />
                {formatDateRange(trip.dateDebut, trip.dateFin)}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-3.5 sm:size-4" />
                {plural(trip.Destinations.length, "destination")}
              </span>
            </div>
            {progress && (
              <ProgressBar percent={progress.percent} label="Avancement du voyage" className="mt-3 bg-white/25 lg:hidden" barClassName="bg-none bg-white" />
            )}
          </div>
        </div>
      </TripCover>
    </Link>
  );
}
