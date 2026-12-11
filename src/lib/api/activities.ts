import "server-only";
import type { Activite, ActiviteInput } from "@/types/activite";
import { gqlFetch } from "./graphql";

const CREATE_ACTIVITY = /* GraphQL */ `
  mutation CreerActivite(
    $destinationId: ID!, $nom: String!, $description: String!,
    $date: Date!, $cout: Float!, $categorie: String!
  ) {
    creerActivite(
      destinationId: $destinationId, nom: $nom, description: $description,
      date: $date, cout: $cout, categorie: $categorie
    ) {
      activite { idActivite }
    }
  }
`;

export async function createActivity(destinationId: string, input: ActiviteInput) {
  const data = await gqlFetch<{ creerActivite: { activite: Pick<Activite, "idActivite"> } }>(
    CREATE_ACTIVITY,
    { destinationId, ...input },
  );
  return data.creerActivite.activite;
}

const UPDATE_ACTIVITY = /* GraphQL */ `
  mutation ModifierActivite(
    $id: ID!, $nom: String, $description: String,
    $date: Date, $cout: Float, $categorie: String
  ) {
    modifierActivite(
      id: $id, nom: $nom, description: $description,
      date: $date, cout: $cout, categorie: $categorie
    ) {
      activite { idActivite }
    }
  }
`;

export async function updateActivity(id: string, input: Partial<ActiviteInput>) {
  await gqlFetch(UPDATE_ACTIVITY, { id, ...input });
}

const DELETE_ACTIVITY = /* GraphQL */ `
  mutation SupprimerActivite($id: ID!) {
    supprimerActivite(id: $id) { ok }
  }
`;

export async function deleteActivity(id: string) {
  await gqlFetch(DELETE_ACTIVITY, { id });
}