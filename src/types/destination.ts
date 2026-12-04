import type { Activite } from "./activity";

// GraphQL
export interface Destination {
  idDestination: string;
  ville: string;
  pays: string;
  dateArrivee: string;
  dateDepart: string;
  Activite: Activite[]; // majuscule : nom du champ Django
}

export type DestinationInput = Pick<Destination, "ville" | "pays" | "dateArrivee" | "dateDepart">;
