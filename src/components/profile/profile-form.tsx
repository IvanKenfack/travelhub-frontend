"use client";

import { useState, useTransition, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CircleAlert, Loader2, Mail, User } from "lucide-react";
import { toast } from "sonner";
import { updateProfileAction, type ProfileFormState } from "@/app/(dashboard)/profil/actions";
import { PasswordField } from "@/components/forms/password-field";
import { TextField } from "@/components/forms/text-field";
import { UserAvatar } from "@/components/layout/user-avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { NOM_MAX, readProfileForm, validateProfile } from "@/lib/validation/profile";
import type { Utilisateur } from "@/types/utilisateur";

export function ProfileForm({ user }: { user: Utilisateur }) {
  const router = useRouter();
  const [state, setState] = useState<ProfileFormState>({});
  const [pending, startTransition] = useTransition();
  // Change après un enregistrement : remonte les champs pour vider les mots de passe
  // et reprendre les valeurs enregistrées
  const [saveCount, setSaveCount] = useState(0);
  const errors = state.fieldErrors ?? {};

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Envoi manuel : avec <form action>, React viderait les champs après une erreur
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const { errors: invalid } = validateProfile(readProfileForm(formData));
    if (invalid) {
      setState({ fieldErrors: invalid });
      form.querySelector<HTMLElement>(`[name="${Object.keys(invalid)[0]}"]`)?.focus();
      return;
    }

    startTransition(async () => {
      const result = await updateProfileAction(formData);
      setState(result);
      if (!result.saved) return;
      toast.success("Profil mis à jour.");
      setSaveCount((n) => n + 1);
      router.refresh();
    });
  }

  return (
    <form key={`${saveCount}|${user.nom}|${user.username}|${user.email}`} onSubmit={handleSubmit} noValidate className="max-w-3xl space-y-5">
      {state.error && (
        <div role="alert" className="flex gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <CircleAlert className="mt-0.5 size-4 shrink-0" />
          <p>{state.error}</p>
        </div>
      )}

      <Card className="[--card-spacing:--spacing(5)]">
        <CardHeader className="flex items-center gap-4">
          <UserAvatar name={user.nom || user.username} large />
          <div className="min-w-0">
            <CardTitle className="text-[17px] font-semibold">Informations personnelles</CardTitle>
            <CardDescription className="truncate">{user.email}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <TextField label="Nom complet" name="nom" maxLength={NOM_MAX} autoComplete="name" defaultValue={user.nom} error={errors.nom} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Nom d'utilisateur" name="username" required icon={User} autoComplete="username" defaultValue={user.username} error={errors.username} />
            <TextField label="Courriel" name="email" type="email" required icon={Mail} autoComplete="email" defaultValue={user.email} error={errors.email} />
          </div>
        </CardContent>
      </Card>

      <Card className="[--card-spacing:--spacing(5)]">
        <CardHeader>
          <CardTitle className="text-[17px] font-semibold">Mot de passe</CardTitle>
          <CardDescription>Laissez vide pour conserver votre mot de passe actuel.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <PasswordField label="Nouveau mot de passe" name="newPassword" autoComplete="new-password" showStrength error={errors.newPassword} />
            <PasswordField label="Confirmer le mot de passe" name="confirmPassword" autoComplete="new-password" error={errors.confirmPassword} />
          </div>
          <div className="sm:w-1/2 sm:pr-2.5">
            <PasswordField label="Mot de passe actuel" name="currentPassword" autoComplete="current-password" error={errors.currentPassword} />
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2.5">
          <Link href="/tableau-de-bord" className={cn(buttonVariants({ variant: "outline" }), "h-[38px] bg-card px-4")}>
            Annuler
          </Link>
          <Button type="submit" disabled={pending} className="h-[38px] px-4">
            {pending ? <Loader2 className="animate-spin" /> : <Check />}
            Enregistrer
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
