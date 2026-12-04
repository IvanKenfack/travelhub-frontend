"use client";

import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { searchTrips, sortTrips, STATUT_LABELS, STATUTS, type TripItem, type TripSort } from "@/lib/trips";
import { cn } from "@/lib/utils";
import type { Statut } from "@/types/voyage";
import { TripCard } from "./trip-card";

// Client Component : filtrer des voyages déjà chargés est instantané, sans nouvel appel à Django
export function TripsExplorer({ trips, initialQuery }: { trips: TripItem[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [statut, setStatut] = useState<Statut | null>(null);
  const [sort, setSort] = useState<TripSort>("recent");

  const found = searchTrips(trips, query);
  const visible = sortTrips(statut ? found.filter((t) => t.statut === statut) : found, sort);

  const filters = [
    { value: null, label: "Tous", count: found.length },
    ...STATUTS.map((value) => ({
      value,
      label: STATUT_LABELS[value],
      count: found.filter((t) => t.statut === value).length,
    })),
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filtrer par statut" className="flex max-w-full gap-0.5 overflow-x-auto rounded-[10px] border bg-muted p-1">
          {filters.map(({ value, label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={statut === value}
              onClick={() => setStatut(value)}
              className={cn(
                "flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
                statut === value && "bg-card text-foreground shadow-xs",
              )}
            >
              {label}
              <span className={cn("rounded-full bg-border px-1.5 text-[11px] text-slate-600", statut === value && "bg-primary-soft text-primary")}>
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex w-full gap-3 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-60 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Filtrer par titre ou ville"
              placeholder="Titre ou ville…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-[38px] bg-card pl-9"
            />
          </div>
          <NativeSelect
            aria-label="Trier"
            value={sort}
            onChange={(event) => setSort(event.target.value as TripSort)}
            className="shrink-0 rounded-lg bg-card [&_select]:h-[38px]"
          >
            <NativeSelectOption value="recent">Plus récents</NativeSelectOption>
            <NativeSelectOption value="ancien">Plus anciens</NativeSelectOption>
            <NativeSelectOption value="titre">Titre A → Z</NativeSelectOption>
          </NativeSelect>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Aucun voyage trouvé"
          description="Aucun voyage ne correspond à ces filtres."
          action={
            <Button variant="outline" className="mt-2 h-[38px] bg-card px-4" onClick={() => { setQuery(""); setStatut(null); }}>
              Effacer les filtres
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((trip) => (
            <li key={trip.id_voyage} className="grid"><TripCard trip={trip} /></li>
          ))}
        </ul>
      )}
    </div>
  );
}
