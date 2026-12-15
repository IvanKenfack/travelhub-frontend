import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ActivityForm } from "@/components/destinations/activity-form";
import { getOwnedDestination } from "@/lib/api/destinations";

export const metadata: Metadata = { title: "Nouvelle activité · TravelHub" };

export default async function NewActivityPage({
  params,
}: {
  params: Promise<{ id: string; destinationId: string }>;
}) {
  const { id, destinationId } = await params;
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
        <h1 className="text-2xl font-bold tracking-tight">Nouvelle activité</h1>
        <p className="text-sm text-muted-foreground">À {destination.ville}, {destination.pays}.</p>
      </div>
      <ActivityForm target={{ tripId: id, destinationId }} stay={{ dateArrivee: destination.dateArrivee, dateDepart: destination.dateDepart }} />
    </div>
  );
}