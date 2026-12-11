import "server-only";
import type { Destination, DestinationInput } from "@/types/destination";
import type { Utilisateur } from "@/types/utilisateur";
import { ApiError } from "./errors";
import { gqlFetch } from "./graphql";

//lecture(query)

/** Une destination + son voyage parent*/
export interface DestinationDetail extends Destination {
  Voyage: {
    idVoyage: string;
    titre: string;
    proprietaire: Pick<Utilisateur, "idUtilisateur"> | null;
  };
}

const DESTINATION_DETAIL_QUERY = /* GraphQL */ `
  query DestinationDetail($id: ID!) {
    moi { idUtilisateur }
    destination(id: $id) {
      idDestination ville pays dateArrivee dateDepart
      Activite { idActivite nom description date cout categorie }
      Voyage { idVoyage titre proprietaire { idUtilisateur } }
    }
  }
`;

/**la destination, ses activités et son voyage en une seule requête */
export async function getDestinationDetail(id: string) {
  const { moi, destination } = await gqlFetch<{
    moi: Pick<Utilisateur, "idUtilisateur">;
    destination: DestinationDetail | null;
  }>(DESTINATION_DETAIL_QUERY, { id });

  if (!destination) throw new ApiError(404, "Cette destination est introuvable.");

  return {
    destination,
    //pour que seul le propriétaire du voyage modifie
    isOwner: destination.Voyage.proprietaire?.idUtilisateur === moi.idUtilisateur,
  };
}

//modificaton(mutation)

const CREATE_DESTINATION = /* GraphQL */ `
  mutation CreerDestination($voyageId: ID!, $ville: String!, $pays: String!, $dateArrivee: Date, $dateDepart: Date) {
    creerDestination(voyageId: $voyageId, ville: $ville, pays: $pays, dateArrivee: $dateArrivee, dateDepart: $dateDepart) {
      destination { idDestination }
    }
  }
`;

export async function createDestination(voyageId: string, input: DestinationInput) {
  const data = await gqlFetch<{ creerDestination: { destination: Pick<Destination, "idDestination"> } }>(
    CREATE_DESTINATION,
    { voyageId, ...input },
  );
  return data.creerDestination.destination;
}

const UPDATE_DESTINATION = /* GraphQL */ `
  mutation ModifierDestination($id: ID!, $ville: String, $pays: String, $dateArrivee: Date, $dateDepart: Date) {
    modifierDestination(id: $id, ville: $ville, pays: $pays, dateArrivee: $dateArrivee, dateDepart: $dateDepart) {
      destination { idDestination }
    }
  }
`;

export async function updateDestination(id: string, input: Partial<DestinationInput>) {
  await gqlFetch(UPDATE_DESTINATION, { id, ...input });
}

const DELETE_DESTINATION = /* GraphQL */ `
  mutation SupprimerDestination($id: ID!) {
    supprimerDestination(id: $id) { ok }
  }
`;

export async function deleteDestination(id: string) {
  await gqlFetch(DELETE_DESTINATION, { id });
}