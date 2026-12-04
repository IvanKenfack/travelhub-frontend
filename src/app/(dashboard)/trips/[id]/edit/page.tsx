import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { TripForm } from "@/components/trips/trip-form";
import { ApiError } from "@/lib/api/errors";
import { getTrip } from "@/lib/api/trips";

export const metadata: Metadata = { title: "Modifier le voyage · TravelHub" };

export default async function EditTripPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const trip = await getTrip(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Modifier le voyage" description={trip.titre} />
      <TripForm trip={trip} />
    </div>
  );
}
