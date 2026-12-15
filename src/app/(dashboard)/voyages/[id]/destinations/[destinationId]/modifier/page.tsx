import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DestinationForm } from "@/components/destinations/destination-form";
import { getOwnedDestination } from "@/lib/api/destinations";

export const metadata: Metadata = { title: "Modifier la destination · TravelHub" };

export default async function EditDestinationPage({
  params,
}: {
  params: Promise<{ id: string; destinationId: string }>;
}) {
  const { id, destinationId } = await params;
  //existe + bon voyage + propriétaire
  const destination = await getOwnedDestination(id, destinationId);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href={`/voyages/${id}/destinations/${destinationId}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {destination.ville}
      </Link>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Modifier la destination</h1>
        <p className="text-sm text-muted-foreground">{destination.ville}, {destination.pays}</p>
      </div>
      <DestinationForm
        tripId={id}
        tripPeriod={{ dateDebut: destination.Voyage.dateDebut, dateFin: destination.Voyage.dateFin }}
        destination={destination}
      />
    </div>
  );
}