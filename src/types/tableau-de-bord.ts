import type { Utilisateur } from "./utilisateur";
import type { VoyageApercu } from "./voyage";

// GraphQL : moi + mesVoyages
export interface DashboardData {
  moi: Utilisateur;
  mesVoyages: VoyageApercu[];
}
