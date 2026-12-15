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

  it("refuse des dates hors de la durée du voyage", () => {
    const voyage = { dateDebut: "2027-04-01", dateFin: "2027-04-10" };
    const { data, errors } = validateDestination(
      { ville: "Kyoto", pays: "Japon", dateArrivee: "2027-03-30", dateDepart: "2027-04-12" },
      voyage,
    );
    expect(data).toBeNull();
    expect(errors.dateArrivee).toMatch(/^Choisissez une date entre le/);
    expect(errors.dateDepart).toMatch(/^Choisissez une date entre le/);
  });

  it("accepte des dates aux bornes du voyage", () => {
    const voyage = { dateDebut: "2027-04-01", dateFin: "2027-04-10" };
    const { data } = validateDestination(
      { ville: "Kyoto", pays: "Japon", dateArrivee: "2027-04-01", dateDepart: "2027-04-10" },
      voyage,
    );
    expect(data).not.toBeNull();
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

  it("refuse une date hors du séjour de la destination", () => {
    const sejour = { dateArrivee: "2027-04-02", dateDepart: "2027-04-07" };
    const { data, errors } = validateActivity({ ...valide, date: "2027-04-08" }, sejour);
    expect(data).toBeNull();
    expect(errors.date).toMatch(/^Choisissez une date entre le/);
  });

  it("accepte une date aux bornes du séjour", () => {
    const sejour = { dateArrivee: "2027-04-02", dateDepart: "2027-04-07" };
    expect(validateActivity({ ...valide, date: "2027-04-02" }, sejour).data).not.toBeNull();
    expect(validateActivity({ ...valide, date: "2027-04-07" }, sejour).data).not.toBeNull();
  });
});