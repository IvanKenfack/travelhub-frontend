"use server";

import { redirect } from "next/navigation";
import { validateLogin } from "@/lib/validation/auth";
import { setSession } from "@/lib/auth/session";
import type { LoginState, TokenPair } from "@/types/auth";

function safeRedirect(value: FormDataEntryValue | null): string {
  const path = typeof value === "string" ? value : "";
  // Empêche les redirections ouvertes vers un autre domaine
  return path.startsWith("/") && !path.startsWith("//") ? path : "/dashboard";
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const identifier = String(formData.get("identifier") ?? "");
  const { data, errors } = validateLogin({
    identifier,
    password: String(formData.get("password") ?? ""),
    remember: formData.get("remember") === "on",
  });
  if (!data) return { fieldErrors: errors, identifier };

  const apiUrl = process.env.TRAVELHUB_API_URL;
  if (!apiUrl) return { error: "Configuration manquante : TRAVELHUB_API_URL.", identifier };

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: data.identifier, password: data.password }),
      cache: "no-store",
    });
  } catch {
    return { error: "Impossible de joindre le serveur TravelHub. Réessayez plus tard.", identifier };
  }

  if (response.status === 400 || response.status === 401) {
    return { error: "Nom d'utilisateur ou mot de passe invalide.", identifier };
  }
  if (!response.ok) {
    return { error: `Erreur du serveur (${response.status}). Réessayez plus tard.`, identifier };
  }

  const tokens = (await response.json()) as TokenPair;
  await setSession(tokens.access, tokens.refresh, data.remember);

  
  redirect(safeRedirect(formData.get("next")));
}