import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";
import { deleteActivityAction } from "@/app/(dashboard)/voyages/[id]/destinations/[destinationId]/actions";
import { ActivityRow } from "@/components/activities/activity-row";
import { ActivityActions } from "@/components/destinations/activity-actions";
import type { Activite } from "@/types/activite";


vi.mock("@/app/(dashboard)/voyages/[id]/destinations/[destinationId]/actions", () => ({
  deleteActivityAction: vi.fn(),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const RANDO: Activite = {
  idActivite: "3",
  nom: "Randonnée au mont Fuji",
  description: "",
  date: "2027-04-04",
  cout: 0,
  categorie: "sport",
};

const TARGET = { tripId: "1", destinationId: "7", activityId: "3" };

afterEach(() => {
  vi.restoreAllMocks(); // remet le vrai window.confirm
  vi.clearAllMocks();   
});

describe("ActivityRow (rendu d'un composant)", () => {
  it("affiche le nom, la catégorie, la date et « Gratuit » pour une activité sans coût", () => {
    render(
      <ul>
        <ActivityRow activity={RANDO} when="Dim. 4 avr." />
      </ul>,
    );

    expect(screen.getByText("Randonnée au mont Fuji")).toBeInTheDocument();
    expect(screen.getByText("Sport · Gratuit")).toBeInTheDocument();
    expect(screen.getByText("Dim. 4 avr.")).toBeInTheDocument();
  });
});

describe("ActivityActions (interaction utilisateur)", () => {
  it("supprime l'activité après confirmation et affiche un message", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true); 
    vi.mocked(deleteActivityAction).mockResolvedValue({}); //ok

    render(<ActivityActions target={TARGET} nom={RANDO.nom} />);
    await userEvent.click(screen.getByRole("button", { name: "Supprimer Randonnée au mont Fuji" }));

    expect(window.confirm).toHaveBeenCalled();
    await waitFor(() => expect(deleteActivityAction).toHaveBeenCalledWith(TARGET));
    await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Activité supprimée."));
  });

  it("ne supprime rien si l'utilisateur annule", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false); //annuler

    render(<ActivityActions target={TARGET} nom={RANDO.nom} />);
    await userEvent.click(screen.getByRole("button", { name: "Supprimer Randonnée au mont Fuji" }));

    expect(deleteActivityAction).not.toHaveBeenCalled();
  });
});