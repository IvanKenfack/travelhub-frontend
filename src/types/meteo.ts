interface Periode {
  debut: string;
  fin: string;
}

export interface MeteoJour {
  date: string;
  condition: string;
  temp_min: number | null;
  temp_max: number | null;
  precipitation_mm: number | null;
  vent_max_kmh: number | null;
}

// REST : /api/destination/{id}/meteo/
export interface Meteo {
  destination: {
    id: number;
    ville: string;
    pays: string;
    latitude: number;
    longitude: number;
    pays_confirme: boolean;
  };
  source: "previsions" | "observations" | "reference_historique";
  periode_voyage: Periode;
  periode_donnees: Periode;
  unites: { temperature: string; precipitation: string; vent: string };
  actuel: {
    temperature: number | null;
    condition: string;
    vent_kmh: number | null;
    precipitation_mm: number | null;
  } | null; // null si ce ne sont pas des prévisions
  resume: {
    temp_min: number | null;
    temp_max: number | null;
    temp_moyenne: number | null;
    precipitation_totale_mm: number | null;
    jours_pluvieux: number;
    vent_max_kmh: number | null;
  };
  jours: MeteoJour[];
  attribution: string;
}
