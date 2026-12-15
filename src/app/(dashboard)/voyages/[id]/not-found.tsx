import Link from "next/link";
import { MapPinOff } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TripNotFound() {
  return (
    <EmptyState
      icon={MapPinOff}
      title="Voyage introuvable"
      description="Ce voyage n’existe pas, a été supprimé, ou ne vous est pas accessible."
      action={<Link href="/voyages" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>Voir mes voyages</Link>}
    />
  );
}
