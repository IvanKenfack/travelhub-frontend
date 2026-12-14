import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CountryCard } from "@/components/destinations/country-card";
import type { Pays } from "@/types/pays";

const JAPON: Pays = {
  code: "JP",
  nom: "Japon",
  capitale: "Tokyo",
  continent: "Asie",
  monnaie: "JPY",
  langues: ["Japonais"],
};

/** Une fausse réponse HTTP, avec le hook utilise */
function fakeResponse(status: number, body: unknown) {
  return { ok: status < 400, status, redirected: false, json: async () => body };
}

afterEach(() => vi.unstubAllGlobals()); 

describe("CountryCard", () => {
  it("affiche les informations du pays reçues de l'API (appel d'API simulé)", async () => {
    const fetchMock = vi.fn().mockResolvedValue(fakeResponse(200, JAPON));
    vi.stubGlobal("fetch", fetchMock); //remplace par la fausse fonction

    render(<CountryCard destinationId="7" />);
    expect(screen.getByLabelText("Chargement des informations du pays")).toBeInTheDocument();

    expect(await screen.findByRole("heading", { name: /Japon/ })).toBeInTheDocument();
    expect(screen.getByText("Tokyo")).toBeInTheDocument();
    expect(screen.getByText("Japonais")).toBeInTheDocument();

    expect(fetchMock).toHaveBeenCalledWith("/api/destinations/7/pays", expect.anything());
  });

  it("affiche une erreur, puis réessaie quand on clique sur « Réessayer » (cas d'erreur)", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(fakeResponse(502, { message: "Impossible de joindre le serveur TravelHub." })) //echec1
      .mockResolvedValueOnce(fakeResponse(200, JAPON)); // succes
    vi.stubGlobal("fetch", fetchMock);

    render(<CountryCard destinationId="7" />);

    
    expect(await screen.findByRole("alert")).toHaveTextContent("Impossible de joindre le serveur TravelHub.");

    
    await userEvent.click(screen.getByRole("button", { name: /Réessayer/ }));

    expect(await screen.findByRole("heading", { name: /Japon/ })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});