"use client";

import { useActionState, useState, type SubmitEvent } from "react";
import { Loader2, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/forms/text-field";
import { PasswordField } from "@/components/forms/password-field";
import { registerAction } from "@/app/(auth)/inscription/actions";
import { readRegisterForm, validateRegister, type RegisterFieldErrors } from "@/lib/validation/auth";
import type { RegisterState } from "@/types/authentification";

const initialState: RegisterState = {};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const [clientErrors, setClientErrors] = useState<RegisterFieldErrors>({});

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    const { errors } = validateRegister(readRegisterForm(new FormData(event.currentTarget)));
    if (errors) {
      event.preventDefault();
      setClientErrors(errors);
    } else {
      setClientErrors({});
    }
  }

  const fieldErrors = Object.keys(clientErrors).length ? clientErrors : state.fieldErrors ?? {};

  return (
    <form action={formAction} onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Prénom"
          name="firstName"
          autoComplete="given-name"
          defaultValue={state.values?.firstName}
          error={fieldErrors.firstName}
        />
        <TextField
          label="Nom"
          name="lastName"
          autoComplete="family-name"
          defaultValue={state.values?.lastName}
          error={fieldErrors.lastName}
        />
      </div>

      <TextField
        label="Nom d’utilisateur"
        name="username"
        required
        icon={User}
        autoComplete="username"
        defaultValue={state.values?.username}
        error={fieldErrors.username}
      />

      <TextField
        label="Courriel"
        name="email"
        type="email"
        required
        icon={Mail}
        autoComplete="email"
        defaultValue={state.values?.email}
        error={fieldErrors.email}
      />

      <PasswordField
        label="Mot de passe"
        name="password"
        required
        autoComplete="new-password"
        showStrength
        error={fieldErrors.password}
      />

      <Button type="submit" disabled={pending} className="h-11 w-full bg-teal-700 text-base hover:bg-teal-800">
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Création du compte…
          </>
        ) : (
          "Créer mon compte"
        )}
      </Button>
    </form>
  );
}