"use client";

import { Building2, Coins, Globe, Languages, RefreshCw, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDestinationInfo } from "@/hooks/use-destination-info";
import type { Pays } from "@/types/pays";

/** "JP" → 🇯🇵 : chaque lettre devient un « symbole régional » Unicode */
function flag(code: string) {
  return code
    .toUpperCase()
    .replace(/./g, (letter) => String.fromCodePoint(0x1f1e6 + letter.charCodeAt(0) - 65));
}

export function CountryCard({ destinationId }: { destinationId: string }) {
   
  const { state, retry } = useDestinationInfo<Pays>(destinationId, "pays");

  if (state.status === "loading") {
    return (
      <div aria-busy="true" aria-label="Chargement des informations du pays" className="space-y-3 rounded-xl border bg-card p-5">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border bg-card p-5">
        <p className="font-semibold">Informations du pays indisponibles</p>
        <p className="text-sm text-muted-foreground">{state.message}</p>
        <Button variant="outline" onClick={retry}>
          <RefreshCw /> Réessayer
        </Button>
      </div>
    );
  }

  const pays = state.data;
  return (
    <section aria-label="Informations du pays" className="rounded-xl border bg-card p-5 shadow-xs">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        <Globe className="size-4" /> Pays · Countries GraphQL
      </p>
      <h2 className="mt-2 flex items-center gap-2 text-xl font-bold">
        <span aria-hidden>{flag(pays.code)}</span> {pays.nom}
      </h2>

      <dl className="mt-4 divide-y text-sm">
        <Row icon={Building2} label="Capitale" value={pays.capitale ?? "–"} />
        <Row icon={Coins} label="Monnaie" value={pays.monnaie ?? "–"} />
        <Row icon={Languages} label="Langues" value={pays.langues.length ? pays.langues.join(", ") : "–"} />
        <Row icon={Globe} label="Continent" value={pays.continent} />
      </dl>
    </section>
  );
}


function Row({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" /> {label}
      </dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}