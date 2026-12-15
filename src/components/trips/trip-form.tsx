"use client";

import { useState, useTransition, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CircleAlert, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { saveTripAction, type TripFormState } from "@/app/(dashboard)/voyages/actions";
import { TextField } from "@/components/forms/text-field";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { STATUT_LABELS, STATUTS } from "@/lib/trips";
import { cn } from "@/lib/utils";
import { DESCRIPTION_MAX, readTripForm, TITRE_MAX, validateTrip } from "@/lib/validation/trip";
import type { Voyage } from "@/types/voyage";

/** Création (sans trip) et modification (avec trip) */
export function TripForm({ trip }: { trip?: Voyage }) {
  const router = useRouter();
  const [state, setState] = useState<TripFormState>({});
  const [pending, startTransition] = useTransition();
  const errors = state.fieldErrors ?? {};

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Envoi manuel : avec <form action>, React viderait les champs après une erreur
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const { errors: invalid } = validateTrip(readTripForm(formData));
    if (invalid) {
      setState({ fieldErrors: invalid });
      form.querySelector<HTMLElement>(`[name="${Object.keys(invalid)[0]}"]`)?.focus();
      return;
    }

    startTransition(async () => {
      const result = await saveTripAction(trip?.id_voyage ?? null, formData);
      setState(result);
      if (result.savedId === undefined) return;
      toast.success(trip ? "Voyage modifié." : "Voyage créé.");
      router.push(`/voyages/${result.savedId}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-3xl space-y-5">
      {state.error && (
        <div role="alert" className="flex gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <CircleAlert className="mt-0.5 size-4 shrink-0" />
          <p>{state.error}</p>
        </div>
      )}

      <Card className="[--card-spacing:--spacing(5)]">
        <CardHeader>
          <CardTitle className="text-[17px] font-semibold">Informations générales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <TextField label="Titre du voyage" name="titre" required maxLength={TITRE_MAX} defaultValue={trip?.titre} error={errors.titre} />

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Date de départ" name="dateDebut" type="date" required defaultValue={trip?.dateDebut} error={errors.dateDebut} className="pr-3" />
            <TextField label="Date de retour" name="dateFin" type="date" required defaultValue={trip?.dateFin} error={errors.dateFin} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="statut">Statut</Label>
            <NativeSelect
              id="statut"
              name="statut"
              defaultValue={trip?.statut ?? "programmé"}
              aria-invalid={!!errors.statut}
              aria-describedby={errors.statut ? "statut-error" : undefined}
              className="w-full sm:w-1/2 [&_select]:h-11"
            >
              {STATUTS.map((statut) => (
                <NativeSelectOption key={statut} value={statut}>{STATUT_LABELS[statut]}</NativeSelectOption>
              ))}
            </NativeSelect>
            <FieldError id="statut-error" message={errors.statut} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              Description<span className="text-red-600">*</span>
            </Label>
            <Textarea
              id="description"
              name="description"
              required
              maxLength={DESCRIPTION_MAX}
              defaultValue={trip?.description}
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? "description-error" : "description-hint"}
              className="min-h-24"
            />
            {errors.description ? (
              <FieldError id="description-error" message={errors.description} />
            ) : (
              <p id="description-hint" className="text-xs text-muted-foreground">{DESCRIPTION_MAX} caractères maximum.</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2.5">
          <Link href={trip ? `/voyages/${trip.id_voyage}` : "/voyages"} className={cn(buttonVariants({ variant: "outline" }), "h-[38px] bg-card px-4")}>
            Annuler
          </Link>
          <Button type="submit" disabled={pending} className="h-[38px] px-4">
            {pending ? <Loader2 className="animate-spin" /> : <Check />}
            {trip ? "Enregistrer" : "Créer le voyage"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-sm text-red-600">
      <CircleAlert className="size-4 shrink-0" />
      {message}
    </p>
  );
}
