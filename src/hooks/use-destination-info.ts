"use client";

import { useEffect, useState } from "react";

export type FetchState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

/** Charge /api/destinations/{id}/meteo ou /pays depuis le navigateur  */
export function useDestinationInfo<T>(destinationId: string, info: "meteo" | "pays") {
  const [state, setState] = useState<FetchState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0); 

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/destinations/${destinationId}/${info}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.redirected) {
          window.location.href = response.url; // session expirée
          return;
        }
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.message ?? "Information indisponible.");
        setState({ status: "success", data: body as T });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: error instanceof Error ? error.message : "Information indisponible." });
      });

    return () => controller.abort();
  }, [destinationId, info, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }

  return { state, retry };
}