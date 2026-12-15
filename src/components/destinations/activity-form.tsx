"use client";

import { useActionState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  saveActivityAction,
  type ActivityFormState,
  type ActivityTarget,
} from "@/app/(dashboard)/voyages/[id]/destinations/[destinationId]/actions";
import { formatDateRange } from "@/lib/format";
import { CATEGORIES, type StayPeriod } from "@/lib/validation/activity";
import type { Activite, Categorie } from "@/types/activite";

const CATEGORY_LABELS: Record<Categorie, string> = {
  gastronomie: "Gastronomie",
  sport: "Sport",
  tourisme: "Tourisme",
};

const INITIAL_STATE: ActivityFormState = { errors: {} };

/** Création ou modification avec activity */
export function ActivityForm({
  target,
  stay,
  activity,
}: {
  target: ActivityTarget;
  stay: StayPeriod;
  activity?: Activite;
}) {
  const [state, formAction, pending] = useActionState(saveActivityAction.bind(null, target), INITIAL_STATE);

  
  
  const value = (name: keyof Activite) =>
    state.values?.[name] ?? (activity ? String(activity[name]) : undefined);

  
  const field = (name: string) => ({
    id: name,
    name,
    "aria-invalid": Boolean(state.errors[name]),
    "aria-describedby": state.errors[name] ? `${name}-error` : undefined,
  });

  const isEdit = Boolean(target.activityId);

  return (
    <form action={formAction} noValidate className="space-y-5 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
      {state.message && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <p className="text-sm text-muted-foreground">
        La date doit être comprise dans le séjour : {formatDateRange(stay.dateArrivee, stay.dateDepart)}.
      </p>

      <Field name="nom" label="Nom de l’activité" error={state.errors.nom}>
        <Input {...field("nom")} defaultValue={value("nom")} placeholder="Cérémonie du thé" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field name="date" label="Date" error={state.errors.date}>
          {/* Hors de ces bornes, les jours sont grisés dans le calendrier du navigateur */}
          <Input
            {...field("date")}
            type="date"
            min={stay.dateArrivee}
            max={stay.dateDepart}
            defaultValue={value("date")}
          />
        </Field>

        <Field name="cout" label="Coût ($)" error={state.errors.cout}>
          <Input {...field("cout")} type="number" min={0} step={0.01} inputMode="decimal" defaultValue={value("cout")} placeholder="0" />
        </Field>

        <Field name="categorie" label="Catégorie" error={state.errors.categorie}>
          <select
            {...field("categorie")}
            defaultValue={value("categorie") ?? ""}
            className="h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="" disabled>Choisir…</option>
            {CATEGORIES.map((categorie) => (
              <option key={categorie} value={categorie}>{CATEGORY_LABELS[categorie]}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field name="description" label="Description (facultatif)" error={state.errors.description}>
        <Textarea {...field("description")} rows={3} defaultValue={value("description")} />
      </Field>

      <div className="flex justify-end gap-2">
        <Link
          href={`/voyages/${target.tripId}/destinations/${target.destinationId}`}
          className="inline-flex h-9 items-center rounded-lg border px-4 text-sm font-medium hover:bg-muted"
        >
          Annuler
        </Link>
        <Button type="submit" disabled={pending}>
          {pending ? "Enregistrement…" : isEdit ? "Enregistrer les modifications" : "Ajouter l’activité"}
        </Button>
      </div>
    </form>
  );
}

/** libellé + champ + message */
function Field({ name, label, error, children }: { name: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && <p id={`${name}-error`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}