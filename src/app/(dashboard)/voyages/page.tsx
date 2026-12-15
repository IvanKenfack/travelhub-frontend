import type { Metadata } from "next";
import Link from "next/link";
import { Plane, Plus } from "lucide-react";
import { getLayoutData } from "@/components/layout/layout-data";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { TripsExplorer } from "@/components/trips/trips-explorer";
import { buttonVariants } from "@/components/ui/button";
import { getTrips } from "@/lib/api/trips";
import { getTripCovers } from "@/lib/supabase/images";
import { toTripItems } from "@/lib/trips";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Mes voyages · TravelHub" };

export default async function TripsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";

  // REST pour les voyages ; les villes viennent de la requête GraphQL déjà faite par le layout
  const [trips, dashboard] = await Promise.all([getTrips(), getLayoutData()]);
  const covers = await getTripCovers(trips.map((trip) => trip.id_voyage));

  return (
    <div className="space-y-6">
      <PageHeader title="Mes voyages" description="Gérez vos voyages, leurs destinations et leurs activités." />
      {trips.length === 0 ? (
        <EmptyState
          icon={Plane}
          title="Aucun voyage pour l’instant"
          description="Créez votre premier voyage pour planifier vos destinations et vos activités."
          action={
            <Link href="/voyages/nouveau" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>
              <Plus />
              Créer un voyage
            </Link>
          }
        />
      ) : (
        // key : une nouvelle recherche depuis la barre supérieure remplace le filtre actuel
        <TripsExplorer key={query} trips={toTripItems(trips, dashboard, covers)} initialQuery={query} />
      )}
    </div>
  );
}
