# TravelHub — Front-end

Front-end de TravelHub (TP2, INF37407 — Technologies de l'inforoute) : une application Next.js pour planifier ses voyages, leurs destinations et leurs activités. Elle consomme l'API Django réalisée au TP1.

Déployé sur Vercel : https://travelhub-frontend-eight.vercel.app

## Fonctionnalités

- Inscription, connexion et déconnexion (jetons JWT dans des cookies `httpOnly`, rafraîchis automatiquement par `src/proxy.ts`)
- Tableau de bord : voyage en cours, voyages à venir, activités, actions rapides
- Voyages : liste, création, modification, suppression, photos (stockées dans Supabase Storage)
- Destinations : ajout, modification, suppression, météo et informations sur le pays. Les dates sont limitées à la durée du voyage (jours grisés dans le calendrier, vérification sur le serveur)
- Activités : ajout, modification, suppression. La date est limitée au séjour de la destination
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

## Routes

Toutes les adresses sont en français. Les pages sous `/tableau-de-bord`, `/voyages` et `/profil` exigent une session : sinon, `src/proxy.ts` redirige vers `/connexion?suivant=<page demandée>`.

| Route | Page |
| --- | --- |
| `/connexion` | Connexion (`?expiree=1` affiche le message de session expirée) |
| `/inscription` | Inscription |
| `/tableau-de-bord` | Tableau de bord |
| `/profil` | Profil de l'utilisateur |
| `/voyages` | Liste des voyages (`?q=` pour rechercher) |
| `/voyages/nouveau` | Nouveau voyage |
| `/voyages/[id]` | Détail d'un voyage |
| `/voyages/[id]/modifier` | Modifier un voyage |
| `/voyages/[id]/destinations/nouvelle` | Nouvelle destination |
| `/voyages/[id]/destinations/[destinationId]` | Détail d'une destination |
| `/voyages/[id]/destinations/[destinationId]/modifier` | Modifier une destination |
| `/voyages/[id]/destinations/[destinationId]/activites/nouvelle` | Nouvelle activité |
| `/voyages/[id]/destinations/[destinationId]/activites/[activityID]/modifier` | Modifier une activité |
| `/session-expiree` | Supprime les cookies de session puis redirige vers `/connexion` |
| `/api/destinations/[id]/meteo` et `/pays` | Relaie la météo et les informations du pays depuis l'API Django |

Les anciennes adresses anglaises (`/trips/…`, `/login`, `/dashboard`, etc.) redirigent vers leur équivalent français : voir `redirects()` dans `next.config.ts`.

## Structure

```
src/
├── app/
│   ├── (auth)/            # connexion/ et inscription/
│   ├── (dashboard)/       # pages protégées : tableau-de-bord/, voyages/, profil/
│   ├── api/destinations/  # route qui relaie la météo et les infos pays de l'API
│   └── session-expiree/   # nettoie les cookies quand la session est terminée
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
