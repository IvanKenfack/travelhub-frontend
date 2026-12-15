"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteDestinationAction } from "@/app/(dashboard)/voyages/[id]/destinations/actions";

export function DestinationActions({
  tripId,
  destinationId,
  ville,
  activityCount,
}: {
  tripId: string;
  destinationId: string;
  ville: string;
  activityCount: number;
}) {
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    const extra = activityCount > 0 ? ` Ses ${activityCount} activité(s) seront aussi supprimées.` : "";
    if (!window.confirm(`Supprimer la destination « ${ville} » ?${extra} Cette action est irréversible.`)) return;

    startTransition(async () => {
      const result = await deleteDestinationAction({ tripId, destinationId });
      
      if (result?.error) toast.error(result.error);
    });
  }

  return (
    <div className="flex shrink-0 gap-2">
      <Link
        href={`/voyages/${tripId}/destinations/${destinationId}/modifier`}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium hover:bg-muted"
      >
        <Pencil className="size-4" />
        Modifier
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={pending}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-destructive/40 px-3.5 text-sm font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
      >
        <Trash2 className="size-4" />
        {pending ? "Suppression…" : "Supprimer"}
      </button>
    </div>
  );
}