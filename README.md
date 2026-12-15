# TravelHub — Front-end

Front-end de TravelHub (TP2, INF37407 — Technologies de l'inforoute) : une application Next.js pour planifier ses voyages, leurs destinations et leurs activités. Elle consomme l'API Django réalisée au TP1.

Déployé sur Vercel : https://travelhub-frontend-eight.vercel.app

## Fonctionnalités

- Inscription, connexion et déconnexion (jetons JWT dans des cookies `httpOnly`, rafraîchis automatiquement par `src/proxy.ts`)
- Tableau de bord : voyage en cours, voyages à venir, activités, actions rapides
- Voyages : liste, création, modification, suppression, photos (stockées dans Supabase Storage)
- Destinations : ajout, modification, suppression, météo et informations sur le pays
- Activités : ajout, modification, suppression
- Profil utilisateur
- États de chargement, pages d'erreur et pages introuvables

## Technologies

- Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui, Base UI, lucide-react, sonner
- Zod pour la validation des formulaires
- Supabase (Storage + table `trip_images`) pour les photos des voyages
- Vitest et Testing Library pour les tests

## Prérequis

- Node.js 20 ou plus récent
- L'API TravelHub (Django, TP1) accessible localement ou en ligne
- Un projet Supabase (pour les photos)

## Installation

```bash
npm install
cp .env.example .env.local
```

Remplir `.env.local` :

| Variable | Description |
| --- | --- |
| `TRAVELHUB_API_URL` | URL de l'API Django, sans `/` final (ex. `http://localhost:8000`) |
| `SUPABASE_URL` | URL du projet Supabase (Project Settings) |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé secrète Supabase, utilisée côté serveur seulement. Ne jamais la préfixer par `NEXT_PUBLIC_` |

Dans Supabase, exécuter une fois `supabase/schema.sql` (SQL Editor → New query → Run) pour créer le bucket `trip-images` et la table `trip_images`.

## Scripts

```bash
npm run dev     # serveur de développement sur http://localhost:3000
npm run build   # build de production
npm start       # lance le build de production
npm run lint    # ESLint
npm test        # tests Vitest
```

## Structure

```
src/
├── app/
│   ├── (auth)/            # connexion et inscription
│   ├── (dashboard)/       # pages protégées : tableau de bord, voyages, destinations, activités, profil
│   ├── api/destinations/  # route qui relaie la météo et les infos pays de l'API
│   └── session-expired/   # nettoie les cookies quand la session est terminée
├── components/            # composants d'interface, regroupés par domaine
├── hooks/                 # hooks client
├── lib/
│   ├── api/               # appels à l'API Django (REST et GraphQL)
│   ├── auth/              # session et cookies
│   ├── supabase/          # accès au stockage des photos
│   └── validation/        # schémas Zod
├── types/                 # types partagés
├── __tests__/             # tests Vitest
└── proxy.ts               # rafraîchit le jeton d'accès et protège les routes
docs/                      # notes pour le rapport (modifications du back-end, stratégies de rendu)
supabase/schema.sql        # schéma Supabase
```

Les appels à l'API Django passent par le serveur Next.js : les jetons ne sont jamais exposés au navigateur.
