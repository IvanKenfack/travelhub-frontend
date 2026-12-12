"use client";

import { CloudSun, Droplets, RefreshCw, Thermometer, Wind, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDestinationInfo } from "@/hooks/use-destination-info";
import { formatShortDay } from "@/lib/format";
import type { Meteo } from "@/types/meteo";

const SOURCES: Record<Meteo["source"], string> = {
  previsions: "Prévisions",
  observations: "Météo observée",
  reference_historique: "Moyennes des années passées",
};

const deg = (value: number | null) => (value === null ? "–" : `${Math.round(value)}°`);

export function WeatherCard({ destinationId }: { destinationId: string }) {
  
  const { state, retry } = useDestinationInfo<Meteo>(destinationId, "meteo");

  if (state.status === "loading") {
    return (
      <div aria-busy="true" aria-label="Chargement de la météo" className="space-y-3 rounded-xl border bg-card p-5">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-12 w-32" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border bg-card p-5">
        <p className="font-semibold">Météo indisponible</p>
        <p className="text-sm text-muted-foreground">{state.message}</p>
        <Button variant="outline" onClick={retry}>
          <RefreshCw /> Réessayer
        </Button>
      </div>
    );
  }

  const meteo = state.data;
  return (
    <section aria-label="Météo" className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <div className="bg-linear-to-r from-sky-500 to-teal-500 p-5 text-white">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
          <CloudSun className="size-4" /> Météo · {SOURCES[meteo.source]}
        </p>
        {meteo.actuel ? (
          <div className="mt-2 flex items-end gap-3">
            <span className="text-5xl font-bold">{deg(meteo.actuel.temperature)}</span>
            <span className="pb-1 text-lg font-medium">{meteo.actuel.condition}</span>
          </div>
        ) : (
          <p className="mt-2 text-lg font-medium">
            Entre {deg(meteo.resume.temp_min)} et {deg(meteo.resume.temp_max)} pendant le séjour
          </p>
        )}
      </div>

      <dl className="grid grid-cols-3 gap-3 border-b p-4 text-sm">
        <Stat icon={Thermometer} label="Min / max" value={`${deg(meteo.resume.temp_min)} / ${deg(meteo.resume.temp_max)}`} />
        <Stat icon={Droplets} label="Jours de pluie" value={String(meteo.resume.jours_pluvieux)} />
        <Stat
          icon={Wind}
          label="Vent max"
          value={meteo.resume.vent_max_kmh === null ? "–" : `${Math.round(meteo.resume.vent_max_kmh)} km/h`}
        />
      </dl>

      <ul className="grid grid-cols-4 gap-2 p-4 text-center text-sm sm:grid-cols-7">
        {meteo.jours.slice(0, 7).map((jour) => (
          <li key={jour.date} className="rounded-lg bg-muted/50 p-2">
            <p className="text-xs font-semibold">{formatShortDay(jour.date)}</p>
            <p className="truncate text-[11px] text-muted-foreground" title={jour.condition}>{jour.condition}</p>
            <p className="font-semibold">{deg(jour.temp_max)}</p>
            <p className="text-xs text-muted-foreground">{deg(jour.temp_min)}</p>
          </li>
        ))}
      </ul>

      <p className="px-4 pb-3 text-xs text-muted-foreground">{meteo.attribution}</p>
    </section>
  );
}


function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-4 text-muted-foreground" />
      <div>
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="font-semibold">{value}</dd>
      </div>
    </div>
  );
}