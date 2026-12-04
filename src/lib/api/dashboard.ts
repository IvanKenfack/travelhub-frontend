import "server-only";
import { cache } from "react";
import type { VoyageApercu } from "@/types/voyage";
import type { Utilisateur } from "@/types/utilisateur";
import { gqlFetch } from "./graphql";

export interface DashboardData {
  moi: Utilisateur;
  mesVoyages: VoyageApercu[];
}

const DASHBOARD_QUERY = /* GraphQL */ `
  query Dashboard {
    moi { idUtilisateur username nom email }
    mesVoyages(tri: "dateDebut") {
      idVoyage titre description dateDebut dateFin statut coutTotal
      Destinations {
        idDestination ville pays dateArrivee dateDepart
        Activite { idActivite nom description date cout categorie }
      }
    }
  }
`;

/**
 * GraphQL plutôt que REST : voyages, destinations et activités en une seule requête.
 * cache() : le layout et la page partagent le même appel pendant un rendu.
 */
export const getDashboard = cache(() => gqlFetch<DashboardData>(DASHBOARD_QUERY));
