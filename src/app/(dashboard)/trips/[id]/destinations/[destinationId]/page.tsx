/* export default function Page() {
  return <h1 className="text-2xl font-semibold">Détail de la destination</h1>;
}
*/
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CalendarDays } from "lucide-react";
import { ActivityRow } from "@/components/activities/activity-row";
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

  // Un id qui n'est pas un nombre 
  if (!/^\d+$/.test(destinationId)) notFound();

  const { destination } = await getDestinationDetail(destinationId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error; 
  });

  // /trips/1/destinations/7 pcq la destination 7 doit bien appartenir au voyage 1
  if (destination.Voyage.idVoyage !== id) notFound();

  const activities = [...destination.Activite].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="space-y-6">
      <Link
        href={`/trips/${id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {destination.Voyage.titre}
      </Link>

      <header className="space-y-2">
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
      </header>

      {/* Fichier suivant : la météo et le pays viendront ici */}

      <section aria-labelledby="activites" className="space-y-4 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
        <h2 id="activites" className="text-[17px] font-semibold">
          Activités à {destination.ville}
        </h2>
        {activities.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="Aucune activité"
            description="Aucune activité n’est encore prévue à cette destination."
          />
        ) : (
          <ul className="divide-y">
            {activities.map((activity) => (
              <ActivityRow key={activity.idActivite} activity={activity} when={formatShortDay(activity.date)} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}