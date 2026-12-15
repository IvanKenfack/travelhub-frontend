import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ActivityForm } from "@/components/destinations/activity-form";
import { getOwnedDestination } from "@/lib/api/destinations";

export const metadata: Metadata = { title: "Modifier l’activité · TravelHub" };

export default async function EditActivityPage({
  params,
}: {
    params: Promise<{ id: string; destinationId: string; activityID: string }>;
}) {
    const { id, destinationId, activityID: activityId } = await params; 
  const destination = await getOwnedDestination(id, destinationId);

  
  const activity = destination.Activite.find((a) => a.idActivite === activityId);
  if (!activity) notFound();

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
        <h1 className="text-2xl font-bold tracking-tight">Modifier l’activité</h1>
        <p className="text-sm text-muted-foreground">{activity.nom}</p>
      </div>
      <ActivityForm target={{ tripId: id, destinationId, activityId }} stay={{ dateArrivee: destination.dateArrivee, dateDepart: destination.dateDepart }} activity={activity} />
    </div>
  );
}