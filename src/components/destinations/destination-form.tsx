"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  saveDestinationAction,
  type DestinationFormState,
} from "@/app/(dashboard)/voyages/[id]/destinations/actions";
import { formatDateRange } from "@/lib/format";
import type { DestinationFormValues, TripPeriod } from "@/lib/validation/destination";
import type { Destination } from "@/types/destination";

const FIELDS: {
  name: keyof DestinationFormValues;
  label: string;
  type: "text" | "date";
  placeholder?: string;
}[] = [
  { name: "ville", label: "Ville", type: "text", placeholder: "Kyoto" },
  { name: "pays", label: "Pays", type: "text", placeholder: "Japon" },
  { name: "dateArrivee", label: "Date d’arrivée", type: "date" },
  { name: "dateDepart", label: "Date de départ", type: "date" },
];

const INITIAL_STATE: DestinationFormState = { errors: {} };


export function DestinationForm({
  tripId,
  tripPeriod,
  destination,
}: {
  tripId: string;
  tripPeriod: TripPeriod;
  destination?: Destination;
}) {
  const target = { tripId, destinationId: destination?.idDestination };
  const [state, formAction, pending] = useActionState(saveDestinationAction.bind(null, target), INITIAL_STATE);
  const isEdit = Boolean(destination);

  // Le départ ne peut pas précéder l'arrivée : son minimum suit la date d'arrivée choisie
  const [arrival, setArrival] = useState(state.values?.dateArrivee ?? destination?.dateArrivee ?? "");
  const inTrip = arrival >= tripPeriod.dateDebut && arrival <= tripPeriod.dateFin;

  // Hors de ces bornes, les jours sont grisés dans le calendrier du navigateur
  const bounds = (name: keyof DestinationFormValues) =>
    name === "dateArrivee" ? { min: tripPeriod.dateDebut, max: tripPeriod.dateFin }
    : name === "dateDepart" ? { min: inTrip ? arrival : tripPeriod.dateDebut, max: tripPeriod.dateFin }
    : {};

  return (
    <form action={formAction} noValidate className="space-y-5 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
      {state.message && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <p className="text-sm text-muted-foreground">
        Les dates doivent être comprises dans le voyage : {formatDateRange(tripPeriod.dateDebut, tripPeriod.dateFin)}.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const error = state.errors[field.name];
          return (
            <div key={field.name} className="space-y-1.5">
              <Label htmlFor={field.name}>{field.label}</Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                defaultValue={state.values?.[field.name] ?? destination?.[field.name]}
                {...bounds(field.name)}
                onChange={field.name === "dateArrivee" ? (e) => setArrival(e.target.value) : undefined}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${field.name}-error` : undefined}
              />
              {error && (
                <p id={`${field.name}-error`} className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end gap-2">
        <Link
          href={isEdit ? `/voyages/${tripId}/destinations/${destination?.idDestination}` : `/voyages/${tripId}`}
          className="inline-flex h-9 items-center rounded-lg border px-4 text-sm font-medium hover:bg-muted"
        >
          Annuler
        </Link>
        <Button type="submit" disabled={pending}>
          {pending ? "Enregistrement…" : isEdit ? "Enregistrer les modifications" : "Ajouter la destination"}
        </Button>
      </div>
    </form>
  );
}