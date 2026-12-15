import Link from "next/link";
import { MapPinOff } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";

export default function DestinationNotFound() {
  return (
    <EmptyState
      icon={MapPinOff}
      title="Destination introuvable"
      description="Cette destination n’existe pas, a été supprimée, ou vous n’y avez pas accès."
      action={
        <Link
          href="/voyages"
          className="mt-2 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Retour à mes voyages
        </Link>
      }
    />
  );
}