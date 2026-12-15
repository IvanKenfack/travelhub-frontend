"use server";

import { redirect } from "next/navigation";
import { readRegisterForm, validateRegister, type RegisterInput } from "@/lib/validation/auth";
import { setSession } from "@/lib/auth/session";
import type { RegisterState, TokenPair } from "@/types/authentification";

// Champs Django → champs du formulaire
const FIELD_MAP: Record<string, keyof RegisterInput> = {
  username: "username",
  email: "email",
  password: "password",
  nom: "lastName",
};

export async function registerAction(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const input = readRegisterForm(formData);
  // Le mot de passe n'est jamais renvoyé au client
  const values = {
    firstName: input.firstName,
    lastName: input.lastName,
    username: input.username,
    email: input.email,
  };

  const { data, errors } = validateRegister(input);
  if (!data) return { fieldErrors: errors, values };

  const apiUrl = process.env.TRAVELHUB_API_URL;
  if (!apiUrl) return { error: "Configuration manquante : TRAVELHUB_API_URL.", values };

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/utilisateur/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: data.username,
        email: data.email,
        password: data.password,
        // Django n'a qu'un seul champ pour le nom complet
        nom: `${data.firstName} ${data.lastName}`.trim(),
      }),
      cache: "no-store",
    });
  } catch {
    return { error: "Impossible de joindre le serveur TravelHub. Réessayez plus tard.", values };
  }

  // Erreurs de validation Django : { "username": ["..."], "non_field_errors": ["..."] }
  if (response.status === 400) {
    const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    const fieldErrors: RegisterState["fieldErrors"] = {};
    let general: string | undefined;
    for (const [key, value] of Object.entries(body)) {
      const message = Array.isArray(value) ? String(value[0]) : String(value);
      const field = FIELD_MAP[key];
      if (field) fieldErrors[field] = message;
      else general ??= message;
    }
    return { fieldErrors, error: general, values };
  }
  if (!response.ok) {
    return { error: `Erreur du serveur (${response.status}). Réessayez plus tard.`, values };
  }

  // Connexion automatique après l'inscription
  let loggedIn = false;
  try {
    const tokenResponse = await fetch(`${apiUrl}/api/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: data.username, password: data.password }),
      cache: "no-store",
    });
    if (tokenResponse.ok) {
      const tokens = (await tokenResponse.json()) as TokenPair;
      await setSession(tokens.access, tokens.refresh, false);
      loggedIn = true;
    }
  } catch {
    // Le compte existe : l'utilisateur pourra se connecter manuellement
  }

  redirect(loggedIn ? "/tableau-de-bord" : "/connexion");
}