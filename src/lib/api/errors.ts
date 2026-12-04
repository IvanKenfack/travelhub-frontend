// Séparé de rest.ts pour être réutilisé par graphql.ts

const MESSAGES: Record<number, string> = {
  400: "Certaines informations sont invalides.",
  403: "Vous n'avez pas la permission d'effectuer cette action.",
  404: "Cette ressource est introuvable.",
};

export class ApiError extends Error {
  constructor(
    /** Code HTTP, ou 0 si le serveur est injoignable */
    readonly status: number,
    message: string,
    /** Erreurs de validation Django, par champ : { titre: "Ce champ est obligatoire." } */
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Traduit une réponse d'erreur de Django en ApiError */
export function toApiError(status: number, body: unknown): ApiError {
  const fieldErrors: Record<string, string> = {};
  let message = MESSAGES[status] ?? `Erreur du serveur (${status}). Réessayez plus tard.`;

  if (status < 500 && body && typeof body === "object" && !Array.isArray(body)) {
    for (const [key, value] of Object.entries(body)) {
      const text = String(Array.isArray(value) ? value[0] : value);
      if (key === "non_field_errors") message = text;
      else if (status === 400 && key !== "detail") fieldErrors[key] = text;
    }
  }
  return new ApiError(status, message, fieldErrors);
}
