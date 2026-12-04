import "server-only";
import type { Utilisateur } from "@/types/utilisateur";
import type { Paginated, Statut, Voyage, VoyageDetail, VoyageInput } from "@/types/voyage";
import { gqlFetch } from "./graphql";
import { apiFetch } from "./rest";

type TripId = number | string;

// encodeURIComponent : l'id peut provenir de l'URL, donc de l'utilisateur
const tripPath = (id: TripId) => `/voyage/${encodeURIComponent(id)}/`;

/** Tous les voyages de l'utilisateur (Django les renvoie par pages de 10) */
export async function getTrips(filters: { statut?: Statut } = {}): Promise<Voyage[]> {
  const trips: Voyage[] = [];
  let hasNext = true;

  for (let page = 1; hasNext; page++) {
    const params = new URLSearchParams({ page: String(page) });
    if (filters.statut) params.set("statut", filters.statut);

    const data = await apiFetch<Paginated<Voyage>>(`/voyage/?${params}`);
    trips.push(...data.results);
    hasNext = data.next !== null;
  }
  return trips;
}

/** Sans les destinations : voir getTripDetail */
export function getTrip(id: TripId): Promise<Voyage> {
  return apiFetch<Voyage>(tripPath(id));
}

export function createTrip(input: VoyageInput): Promise<Voyage> {
  return apiFetch<Voyage>("/voyage/", { method: "POST", body: input });
}

/** PATCH : seuls les champs fournis sont modifiés */
export function updateTrip(id: TripId, input: Partial<VoyageInput>): Promise<Voyage> {
  return apiFetch<Voyage>(tripPath(id), { method: "PATCH", body: input });
}

export function deleteTrip(id: TripId): Promise<void> {
  return apiFetch<void>(tripPath(id), { method: "DELETE" });
}

const TRIP_DETAIL_QUERY = /* GraphQL */ `
  query VoyageDetail($id: ID!) {
    moi { idUtilisateur }
    voyage(id: $id) {
      idVoyage titre description dateDebut dateFin statut coutTotal
      proprietaire { idUtilisateur username nom email }
      participations { role utilisateur { idUtilisateur username nom email } }
      Destinations {
        idDestination ville pays dateArrivee dateDepart
        Activite { idActivite nom description date cout categorie }
      }
    }
  }
`;

/** GraphQL : le voyage, ses destinations et leurs activités en une seule requête */
export async function getTripDetail(id: string) {
  const { moi, voyage } = await gqlFetch<{
    moi: Pick<Utilisateur, "idUtilisateur">;
    voyage: VoyageDetail;
  }>(TRIP_DETAIL_QUERY, { id });
  return { trip: voyage, isOwner: voyage.proprietaire?.idUtilisateur === moi.idUtilisateur };
}
