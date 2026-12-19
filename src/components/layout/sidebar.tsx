import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays, House, Images, LogOut, MapPin, Plane } from "lucide-react";
import { logoutAction } from "@/lib/auth/actions";
import { summarizeTrips, tripProgress } from "@/lib/dashboard";
import { todayIso } from "@/lib/format";
import { ProgressBar } from "@/components/shared/progress-bar";
import { Brand } from "./brand";
import { getLayoutData } from "./layout-data";
import { NavLink } from "./nav-link";
import { UserAvatar } from "./user-avatar";

const itemClass =
  "flex w-full items-center gap-3.5 rounded-[10px] px-3.5 py-3 text-base font-medium text-sidebar-foreground outline-none transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-ring";
const activeClass = "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";
const labelClass = "px-3.5 pt-4 pb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col gap-1 overflow-y-auto bg-sidebar px-4 py-6 text-sidebar-foreground lg:flex">
      <div className="px-2.5 pt-1 pb-5 text-white">
        <Brand large />
      </div>

      <nav aria-label="Navigation principale" className="flex flex-col gap-1">
        <p className={labelClass}>Principal</p>
        <NavLink href="/tableau-de-bord" className={itemClass} activeClassName={activeClass}>
          <House className="size-5" />
          Tableau de bord
        </NavLink>
        <NavLink href="/voyages" className={itemClass} activeClassName={activeClass}>
          <Plane className="size-5" />
          Mes voyages
          <Suspense>
            <Count of="voyages" />
          </Suspense>
        </NavLink>
        <NavLink href="/destinations" className={itemClass} activeClassName={activeClass}>
          <MapPin className="size-5" />
          Destinations
          <Suspense>
            <Count of="destinations" />
          </Suspense>
        </NavLink>
        <NavLink href="/activites" className={itemClass} activeClassName={activeClass}>
          <CalendarDays className="size-5" />
          Activités
          <Suspense>
            <Count of="activites" />
          </Suspense>
        </NavLink>
        <NavLink href="/galerie" className={itemClass} activeClassName={activeClass}>
          <Images className="size-5" />
          Galerie
        </NavLink>
      </nav>

      <p className={labelClass}>Compte</p>
      <form action={logoutAction}>
        <button type="submit" className={itemClass}>
          <LogOut className="size-5" />
          Déconnexion
        </button>
      </form>

      <div className="mt-auto space-y-3 pt-6">
        <Suspense>
          <SidebarFooter />
        </Suspense>
      </div>
    </aside>
  );
}

async function Count({ of }: { of: "voyages" | "destinations" | "activites" }) {
  const data = await getLayoutData();
  if (!data) return null;
  const destinations = data.mesVoyages.flatMap((trip) => trip.Destinations);
  const count = {
    voyages: data.mesVoyages.length,
    destinations: destinations.length,
    activites: destinations.reduce((sum, destination) => sum + destination.Activite.length, 0),
  }[of];
  return (
    <span className="ml-auto rounded-full bg-white/10 px-2.5 text-xs leading-6 text-slate-300">
      {count}
    </span>
  );
}

async function SidebarFooter() {
  const data = await getLayoutData();
  if (!data) return null;

  const { moi, mesVoyages } = data;
  const today = todayIso();
  const { current } = summarizeTrips(mesVoyages, today);
  const progress = current && tripProgress(current, today);
  const name = moi.nom || moi.username;

  return (
    <>
      {current && (
        <Link
          href={`/voyages/${current.idVoyage}`}
          className="block rounded-xl border border-white/10 bg-[linear-gradient(160deg,rgba(20,184,166,.18),rgba(242,107,58,.12))] p-4 text-sm text-slate-200"
        >
          <span className="block text-[15px] font-semibold text-white">Voyage en cours</span>
          <span className="mt-1 block truncate">{current.titre}</span>
          {progress && (
            <>
              <ProgressBar percent={progress.percent} label="Avancement du voyage" className="mt-2.5 bg-white/10" />
              <span className="mt-1.5 block text-slate-400">Jour {progress.day} sur {progress.total}</span>
            </>
          )}
        </Link>
      )}
      <Link
        href="/profil"
        title="Modifier mon profil"
        className="flex items-center gap-3 rounded-xl bg-white/5 p-3 outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        <UserAvatar name={name} large />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-white">{name}</p>
          <p className="truncate text-[13px] text-slate-400">{moi.email}</p>
        </div>
      </Link>
    </>
  );
}