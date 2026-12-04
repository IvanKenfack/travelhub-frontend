import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { TripForm } from "@/components/trips/trip-form";

export const metadata: Metadata = { title: "Nouveau voyage · TravelHub" };

export default function NewTripPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Nouveau voyage" description="Vous pourrez ensuite y ajouter des destinations et des activités." />
      <TripForm />
    </div>
  );
}
