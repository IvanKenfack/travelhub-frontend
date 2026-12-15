import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CalendarDays, Plus } from "lucide-react";
import { ActivityRow } from "@/components/activities/activity-row";
import { ActivityActions } from "@/components/destinations/activity-actions";
import { CountryCard } from "@/components/destinations/country-card";
import { DestinationActions } from "@/components/destinations/destination-actions";
import { WeatherCard } from "@/components/destinations/weather-card";
import { EmptyState } from "@/components/shared/empty-state";
import { getDestinationDetail } from "@/lib/api/destinations";
import { ApiError } from "@/lib/api/errors";
import { formatDateRange, formatShortDay, plural } from "@/lib/format";

export const metadata: Metadata = { title: "Destination · TravelHub" };

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ id: string; destinationId: string }>;
}) {
  const { id, destinationId } = await params;

  
  if (!/^\d+$/.test(destinationId)) notFound();

  const { destination, isOwner } = await getDestinationDetail(destinationId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error; 
  });

  // /voyages/1/destinations/7 
  if (destination.Voyage.idVoyage !== id) notFound();

  const activities = [...destination.Activite].sort((a, b) => a.date.localeCompare(b.date));
  const newActivityHref = `/voyages/${id}/destinations/${destinationId}/activites/nouvelle`;

  return (
    <div className="space-y-6">
      <Link
        href={`/voyages/${id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {destination.Voyage.titre}
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-[32px]">
            {destination.ville}, {destination.pays}
          </h1>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Calendar className="size-4" />
              {formatDateRange(destination.dateArrivee, destination.dateDepart)}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              {plural(activities.length, "activité")}
            </span>
          </div>
        </div>
        {isOwner && (
          <DestinationActions
            tripId={id}
            destinationId={destinationId}
            ville={destination.ville}
            activityCount={activities.length}
          />
        )}
      </header>

      {/* Météo et pays chargés par le navigateur (CSR), côte à côte sur grand écran */}
      <div className="grid items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
        <WeatherCard destinationId={destination.idDestination} />
        <CountryCard destinationId={destination.idDestination} />
      </div>

      <section aria-labelledby="activites" className="space-y-4 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="activites" className="text-[17px] font-semibold">
            Activités à {destination.ville}
          </h2>
          {isOwner && (
            <Link
              href={newActivityHref}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="size-4" />
              Ajouter une activité
            </Link>
          )}
        </div>

        {activities.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="Aucune activité"
            description="Aucune activité n’est encore prévue à cette destination."
          />
        ) : (
          <ul className="divide-y">
            {activities.map((activity) => (
              <ActivityRow
                key={activity.idActivite}
                activity={activity}
                when={formatShortDay(activity.date)}
                actions={
                  isOwner && (
                    <ActivityActions
                      target={{ tripId: id, destinationId, activityId: activity.idActivite }}
                      nom={activity.nom}
                    />
                  )
                }
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}