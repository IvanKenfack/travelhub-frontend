"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { DeleteTripDialog } from "./delete-trip-dialog";

const buttonClass =
  "inline-flex h-9 items-center gap-2 rounded-lg bg-white/90 px-3 text-sm font-medium outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50";

/** Boutons de la page de détail, réservés au propriétaire */
export function TripActions({ tripId, titre }: { tripId: number; titre: string }) {
  const [deleting, setDeleting] = useState(false);

  return (
    <div className="flex gap-2">
      <Link href={`/voyages/${tripId}/modifier`} className={`${buttonClass} text-slate-900`}>
        <Pencil className="size-4" />
        <span className="max-sm:sr-only">Modifier</span>
      </Link>
      <button type="button" onClick={() => setDeleting(true)} className={`${buttonClass} text-destructive`}>
        <Trash2 className="size-4" />
        <span className="max-sm:sr-only">Supprimer</span>
      </button>
      <DeleteTripDialog tripId={tripId} titre={titre} open={deleting} onOpenChange={setDeleting} redirectTo="/voyages" />
    </div>
  );
}
