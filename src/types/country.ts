// REST : /api/destination/{id}/pays/
export interface Pays {
  code: string;
  nom: string;
  capitale: string | null;
  continent: string;
  monnaie: string | null;
  langues: string[];
}
