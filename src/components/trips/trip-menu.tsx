"use client";

import { useState } from "react";
import Link from "next/link";
import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DeleteTripDialog } from "./delete-trip-dialog";

/** Menu « … » d'une carte de voyage */
export function TripMenu({ tripId, titre }: { tripId: number; titre: string }) {
  const [deleting, setDeleting] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions pour ${titre}`}
          className="grid size-[30px] place-items-center rounded-lg bg-white/85 text-slate-900 outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Ellipsis className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem className="py-1.5" render={<Link href={`/voyages/${tripId}/modifier`} />}>
            <Pencil />
            Modifier
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" className="py-1.5" onClick={() => setDeleting(true)}>
            <Trash2 />
            Supprimer
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteTripDialog tripId={tripId} titre={titre} open={deleting} onOpenChange={setDeleting} />
    </>
  );
}
