export type Categorie = "gastronomie" | "sport" | "tourisme";

// GraphQL
export interface Activite {
  idActivite: string;
  nom: string;
  description: string;
  date: string; // "2026-12-03"
  cout: number;
  categorie: Categorie;
}

// Ce que le formulaire envoie
export type ActiviteInput = Omit<Activite, "idActivite">;
