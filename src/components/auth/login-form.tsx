"use client";

import { useActionState, useState, type SubmitEvent } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAction } from "@/app/(auth)/connexion/actions";
import { validateLogin, type LoginFieldErrors } from "@/lib/validation/auth";
import type { LoginState } from "@/types/authentification";

const initialState: LoginState = {};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="text-sm text-red-600">{message}</p>;
}

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [clientErrors, setClientErrors] = useState<LoginFieldErrors>({});

  // Validation avant l'envoi : bloque la requête si un champ est invalide
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    const fd = new FormData(event.currentTarget);
    const { errors } = validateLogin({
      identifier: String(fd.get("identifier") ?? ""),
      password: String(fd.get("password") ?? ""),
      remember: fd.get("remember") === "on",
    });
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
      <input type="hidden" name="next" value={next ?? ""} />

      {state.error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="identifier">Nom d’utilisateur</Label>
        <div className="relative">
          <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <Input
            id="identifier"
            name="identifier"
            autoComplete="username"
            placeholder="alimatou.sadiiia"
            defaultValue={state.identifier}
            aria-invalid={!!fieldErrors.identifier}
            aria-describedby="identifier-error"
            className="h-11 pl-10"
          />
        </div>
        <FieldError id="identifier-error" message={fieldErrors.identifier} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Mot de passe</Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={!!fieldErrors.password}
            aria-describedby="password-error"
            className="h-11 px-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <FieldError id="password-error" message={fieldErrors.password} />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="remember"
          name="remember"
          defaultChecked
          className="data-[state=checked]:border-teal-700 data-[state=checked]:bg-teal-700"
        />
        <Label htmlFor="remember" className="font-normal">Rester connecté</Label>
      </div>

      <Button type="submit" disabled={pending} className="h-11 w-full bg-teal-700 text-base hover:bg-teal-800">
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Connexion…
          </>
        ) : (
          <>
            Se connecter
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}