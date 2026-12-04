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
