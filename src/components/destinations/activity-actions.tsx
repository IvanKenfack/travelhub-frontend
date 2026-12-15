"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  deleteActivityAction,
  type ActivityTarget,
} from "@/app/(dashboard)/voyages/[id]/destinations/[destinationId]/actions";

export function ActivityActions({ target, nom }: { target: Required<ActivityTarget>; nom: string }) {
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    // Confirmation obligatoire avant de supp
    if (!window.confirm(`Supprimer l’activité « ${nom} » ? Cette action est irréversible.`)) return;

    startTransition(async () => {
      const { error } = await deleteActivityAction(target);
      if (error) toast.error(error);
      else toast.success("Activité supprimée.");
    });
  }

  return (
    <div className="flex shrink-0 gap-1">
      <Link
        href={`/voyages/${target.tripId}/destinations/${target.destinationId}/activites/${target.activityId}/modifier`}
        aria-label={`Modifier ${nom}`}
        className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <Pencil className="size-4" />
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={pending}
        aria-label={`Supprimer ${nom}`}
        className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}