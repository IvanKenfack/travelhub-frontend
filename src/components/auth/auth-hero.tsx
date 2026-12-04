import { Compass, Settings, Plane, Sparkles, CloudRain, Check } from "lucide-react";
import { HeroFrame } from "./hero-frame";

const features = [
  { icon: Plane, label: "Planification de voyages" },
  { icon: CloudRain, label: "Consultation de météo" },
  { icon: Settings, label: "Gestion d'activités" },
];

const perks = [
  "Créez des voyages et leurs itinéraires",
  "Ajoutez destinations et activités",
  "Téléversez vos plus belles photos",
];

export function LoginHero() {
  return (
    <HeroFrame
      className="bg-[linear-gradient(180deg,#f9a8d4_0%,#fb7185_38%,#c026d3_62%,#6d28d9_80%,#140c2a_100%)]"
      mountains={{ back: "#6b21a88c", front: "#1e1036e6" }}
      decoration={<div aria-hidden className="absolute right-[18%] top-[16%] size-52 rounded-full bg-amber-200/90 blur-md" />}
      footer="© 2026 TravelHub · INF37407 — Technologies de l’inforoute"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur">
        <Sparkles className="size-4" />
        Planification de voyages
      </span>
      <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight xl:text-6xl">
        Chaque voyage commence par un bon plan.
      </h1>
      <p className="text-lg text-white/85">
        Organisez vos itinéraires, destinations et activités, consultez la météo et les informations
        pays — au même endroit.
      </p>
      <ul className="flex flex-wrap gap-3">
        {features.map(({ icon: Icon, label }) => (
          <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
            <Icon className="size-4" />
            {label}
          </li>
        ))}
      </ul>
    </HeroFrame>
  );
}

export function RegisterHero() {
  return (
    <HeroFrame
      className="bg-[radial-gradient(circle_at_30%_20%,#2dab8a_0%,transparent_40%),radial-gradient(circle_at_75%_30%,#6366f1_0%,transparent_40%),linear-gradient(180deg,#134e4a_0%,#1e3a8a_60%,#52525b_100%)]"
      mountains={{ back: "#64748bb3", front: "#374151f2" }}
      footer="© 2026 TravelHub"
    >
      <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight xl:text-6xl">
        Rejoignez TravelHub et partez l’esprit léger.
      </h1>
      <ul className="space-y-4">
        {perks.map((perk) => (
          <li key={perk} className="flex items-center gap-3 text-lg">
            <span className="grid size-8 place-items-center rounded-full bg-white/20">
              <Check className="size-4" />
            </span>
            {perk}
          </li>
        ))}
      </ul>
    </HeroFrame>
  );
}