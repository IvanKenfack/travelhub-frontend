import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { DestinationForm } from "@/components/destinations/destination-form";
import { ApiError } from "@/lib/api/errors";
import { getTripDetail } from "@/lib/api/trips";

export const metadata: Metadata = { title: "Nouvelle destination · TravelHub" };

export default async function NewDestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  //le voyage existe ?
  const { trip, isOwner } = await getTripDetail(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  if (!isOwner) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href={`/voyages/${id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {trip.titre}
      </Link>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Nouvelle destination</h1>
        <p className="text-sm text-muted-foreground">Ajoutez une étape au voyage « {trip.titre} ».</p>
      </div>
      <DestinationForm tripId={id} tripPeriod={{ dateDebut: trip.dateDebut, dateFin: trip.dateFin }} />
    </div>
  );
}