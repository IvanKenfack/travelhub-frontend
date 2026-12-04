import type { Destination } from "./destination";
import type { Participation, Utilisateur } from "./utilisateur";

// Doit correspondre exactement à Django, accents et majuscules compris
export type Statut = "En cours" | "programmé" | "Terminé";

export interface VoyageInput {
  titre: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  statut: Statut;
}

// REST : /api/voyage/
export interface Voyage extends VoyageInput {
  id_voyage: number;
}

// GraphQL : voyage(id)
export interface VoyageDetail extends VoyageInput {
  idVoyage: string;
  coutTotal: number;
  proprietaire: Utilisateur | null;
  participations: Participation[];
  Destinations: Destination[];
}

// GraphQL : mesVoyages, sans les participants
export interface VoyageApercu extends Omit<VoyageDetail, "proprietaire" | "participations"> {
  proprietaire: Pick<Utilisateur, "idUtilisateur"> | null;
}

// Les listes REST sont paginées (10 par page)
export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
