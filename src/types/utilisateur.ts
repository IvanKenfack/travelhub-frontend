export type Role = "propriétaire" | "participant";

// GraphQL
export interface Utilisateur {
  idUtilisateur: string;
  username: string;
  nom: string;
  email: string;
}

export interface Participation {
  role: Role;
  utilisateur: Utilisateur;
}
