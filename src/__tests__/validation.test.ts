import { describe, expect, it } from "vitest";
import { validateActivity } from "@/lib/validation/activity";
import { validateDestination } from "@/lib/validation/destination";

describe("Validation du formulaire de destination", () => {
  it("accepte une destination valide", () => {
    const { data, errors } = validateDestination({
      ville: "Kyoto",
      pays: "Japon",
      dateArrivee: "2027-04-02",
      dateDepart: "2027-04-07",
    });
    expect(data).not.toBeNull();
    expect(errors).toEqual({});
  });

  it("refuse une date de départ avant la date d'arrivée", () => {
    const { data, errors } = validateDestination({
      ville: "Kyoto",
      pays: "Japon",
      dateArrivee: "2027-04-07",
      dateDepart: "2027-04-02",
    });
    expect(data).toBeNull();
    expect(errors.dateDepart).toBe("La date de départ doit être après la date d’arrivée.");
  });

  it("refuse une ville vide ou composée d'espaces", () => {
    const { errors } = validateDestination({ ville: "   ", pays: "Japon", dateArrivee: "2027-04-02", dateDepart: "2027-04-07" });
    expect(errors.ville).toBe("La ville est obligatoire.");
  });
});

describe("Validation du formulaire d'activité", () => {
  const valide = { nom: "Cérémonie du thé", description: "", date: "2027-04-03", cout: "45", categorie: "tourisme" };

  it("convertit le coût saisi (texte) en nombre", () => {
    const { data } = validateActivity(valide);
    expect(data?.cout).toBe(45);
  });

  it("refuse un coût négatif", () => {
    const { errors } = validateActivity({ ...valide, cout: "-10" });
    expect(errors.cout).toBe("Le coût ne peut pas être négatif.");
  });

  it("refuse une catégorie inconnue", () => {
    const { errors } = validateActivity({ ...valide, categorie: "karaoke" });
    expect(errors.categorie).toBe("Choisissez une catégorie.");
  });
});