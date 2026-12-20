import type { NextConfig } from "next";

const supabaseUrl = process.env.SUPABASE_URL;

const nextConfig: NextConfig = {
  experimental: {
    // Envoi des photos : 1 Mo par défaut ; Vercel refuse au-delà de 4,5 Mo
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  images: {
    // next/image n'accepte que les photos de notre bucket
    remotePatterns: supabaseUrl ? [new URL("/storage/v1/object/public/trip-images/**", supabaseUrl)] : [],
  },
  // Anciennes adresses anglaises → adresses françaises (favoris, liens déjà partagés).
  // Testées dans l'ordre : la première règle qui correspond s'applique, d'où les plus
  // précises en premier. Les paramètres (?q=…) sont conservés.
  // 307 (permanent: false) : le navigateur ne mémorise pas la redirection.
  redirects() {
    const d = "/destinations/:destinationId";
    return [
      ["/trips/new", "/voyages/nouveau"],
      ["/trips/:id/edit", "/voyages/:id/modifier"],
      ["/trips/:id/destinations/new", "/voyages/:id/destinations/nouvelle"],
      [`/trips/:id${d}/edit`, `/voyages/:id${d}/modifier`],
      [`/trips/:id${d}/activities/new`, `/voyages/:id${d}/activites/nouvelle`],
      [`/trips/:id${d}/activities/:activityId/edit`, `/voyages/:id${d}/activites/:activityId/modifier`],
      ["/trips/:path*", "/voyages/:path*"], // /trips, /trips/3, /trips/3/destinations/7
      ["/dashboard", "/tableau-de-bord"],
      ["/profile", "/profil"],
      ["/login", "/connexion"],
      ["/register", "/inscription"],
      ["/session-expired", "/session-expiree"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
