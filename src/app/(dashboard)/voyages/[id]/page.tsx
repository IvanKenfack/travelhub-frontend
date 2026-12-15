import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Plus, Users } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { DestinationCard } from "@/components/trips/destination-card";
import { StatusBadge } from "@/components/trips/status-badge";
import { TripActions } from "@/components/trips/trip-actions";
import { TripCover } from "@/components/trips/trip-cover";
import { TripGallery } from "@/components/trips/trip-gallery";
import { TripSummary } from "@/components/trips/trip-summary";
import { ApiError } from "@/lib/api/errors";
import { getTripDetail } from "@/lib/api/trips";
import { formatDateRange, plural } from "@/lib/format";
import { getTripImages } from "@/lib/supabase/images";

export const metadata: Metadata = { title: "Voyage · TravelHub" };

export default async function TripPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const { trip, isOwner } = await getTripDetail(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  // Après getTripDetail : Django a confirmé que l'utilisateur peut voir ce voyage
  const images = await getTripImages(Number(trip.idVoyage));
  const cover = images?.find((image) => image.isCover)?.url;
  const destinations = [...trip.Destinations].sort((a, b) => a.dateArrivee.localeCompare(b.dateArrivee));

  return (
    <div className="space-y-6">
      <TripCover tripId={trip.idVoyage} image={cover} sizes="(min-width: 1024px) 80vw, 100vw" mountains className="rounded-xl">
        <div className="flex min-h-[230px] flex-col justify-between gap-8 p-4 text-white sm:p-6">
          <div className="flex justify-between gap-3">
            <Link href="/voyages" className="inline-flex h-9 items-center gap-2 rounded-lg bg-black/35 px-3 text-sm font-medium outline-none hover:bg-black/50 focus-visible:ring-3 focus-visible:ring-white/60">
              <ArrowLeft className="size-4" />
              <span className="max-sm:sr-only">Retour</span>
            </Link>
            {isOwner && <TripActions tripId={Number(trip.idVoyage)} titre={trip.titre} />}
          </div>
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge statut={trip.statut} />
              <span className="flex h-[22px] items-center gap-1.5 rounded-full bg-black/35 px-2.5 text-[11.5px] font-semibold sm:h-[26px] sm:text-[13px]">
                <Users className="size-3" />
                {plural(trip.participations.length, "voyageur")}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight break-words sm:text-[32px] sm:leading-tight">{trip.titre}</h1>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
              <span className="flex items-center gap-2"><Calendar className="size-3.5" />{formatDateRange(trip.dateDebut, trip.dateFin)}</span>
              <span className="flex items-center gap-2"><MapPin className="size-3.5" />{plural(destinations.length, "destination")}</span>
            </div>
          </div>
        </div>
      </TripCover>

      <div className="grid items-start gap-5 xl:grid-cols-[1.75fr_1fr]">
        <section aria-labelledby="destinations" className="min-w-0 space-y-4">
                    <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="destinations" className="text-[17px] font-semibold">Destinations du voyage</h2>
              <p className="text-sm text-muted-foreground">Les étapes dans l’ordre d’arrivée, avec leurs activités</p>
            </div>
            {isOwner && (
              <Link
                href={`/voyages/${trip.idVoyage}/destinations/nouvelle`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="size-4" />
                Ajouter une destination
              </Link>
            )}
          </div>
          {destinations.length === 0 ? (
            <EmptyState icon={MapPin} title="Aucune destination" description="Ce voyage n’a pas encore de destination." />
          ) : (
            <ol className="space-y-3">
              {destinations.map((destination, i) => (
                <DestinationCard key={destination.idDestination} tripId={trip.idVoyage} destination={destination} step={i + 1} />
              ))}
            </ol>
          )}
        </section>
        <div className="min-w-0 space-y-5">
          <TripSummary trip={trip} />
          <TripGallery tripId={Number(trip.idVoyage)} titre={trip.titre} images={images} canEdit={isOwner} />
        </div>
      </div>
    </div>
  );
}
