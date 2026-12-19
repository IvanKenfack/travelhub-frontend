import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { DestinationCard } from "@/components/trips/destination-card";
import { buttonVariants } from "@/components/ui/button";
import { getDashboard } from "@/lib/api/dashboard";
import { formatDateRange, plural } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Destinations · TravelHub" };

export default async function DestinationsPage() {
  const { mesVoyages } = await getDashboard();
  const trips = mesVoyages.filter((trip) => trip.Destinations.length > 0);
  const total = trips.reduce((sum, trip) => sum + trip.Destinations.length, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Destinations"
        description={total > 0 ? `${plural(total, "destination")} dans ${plural(trips.length, "voyage")}` : undefined}
      />

      {total === 0 ? (
        <EmptyState
          icon={MapPin}
          title="Aucune destination"
          description="Ajoutez une destination depuis la page d’un de vos voyages."
          action={
            <Link href="/voyages" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>
              Voir mes voyages
            </Link>
          }
        />
      ) : (
        trips.map((trip) => {
          const destinations = [...trip.Destinations].sort((a, b) => a.dateArrivee.localeCompare(b.dateArrivee));
          return (
            <section key={trip.idVoyage} aria-labelledby={`voyage-${trip.idVoyage}`} className="space-y-3">
              <div>
                <h2 id={`voyage-${trip.idVoyage}`} className="text-[17px] font-semibold">
                  <Link href={`/voyages/${trip.idVoyage}`} className="hover:underline">{trip.titre}</Link>
                </h2>
                <p className="text-sm text-muted-foreground">{formatDateRange(trip.dateDebut, trip.dateFin)}</p>
              </div>
              <ol className="space-y-3">
                {destinations.map((destination, i) => (
                  <DestinationCard key={destination.idDestination} tripId={trip.idVoyage} destination={destination} step={i + 1} />
                ))}
              </ol>
            </section>
          );
        })
      )}
    </div>
  );
}