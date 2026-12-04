import { Suspense } from "react";
import Link from "next/link";
import { House, LogOut, Plane } from "lucide-react";
import { logoutAction } from "@/lib/auth/actions";
import { summarizeTrips, tripProgress } from "@/lib/dashboard";
import { todayIso } from "@/lib/format";
import { ProgressBar } from "@/components/shared/progress-bar";
import { Brand } from "./brand";
import { getLayoutData } from "./layout-data";
import { NavLink } from "./nav-link";
import { UserAvatar } from "./user-avatar";

const itemClass =
  "flex w-full items-center gap-3 rounded-[9px] px-3 py-2.5 text-sm font-medium text-sidebar-foreground outline-none transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-ring";
const activeClass = "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";
const labelClass = "px-3 pt-3.5 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-1 overflow-y-auto bg-sidebar px-3.5 py-5 text-sidebar-foreground lg:flex">
      <div className="px-2.5 pt-1 pb-5 text-white">
        <Brand />
      </div>

      <nav aria-label="Navigation principale" className="flex flex-col gap-1">
        <p className={labelClass}>Principal</p>
        <NavLink href="/dashboard" className={itemClass} activeClassName={activeClass}>
          <House className="size-4" />
          Tableau de bord
        </NavLink>
        <NavLink href="/trips" className={itemClass} activeClassName={activeClass}>
          <Plane className="size-4" />
          Mes voyages
          <Suspense>
            <TripCount />
          </Suspense>
        </NavLink>
      </nav>

      <p className={labelClass}>Compte</p>
      <form action={logoutAction}>
        <button type="submit" className={itemClass}>
          <LogOut className="size-4" />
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

async function TripCount() {
  const data = await getLayoutData();
  if (!data) return null;
  return (
    <span className="ml-auto rounded-full bg-white/10 px-2 text-[11px] leading-5 text-slate-300">
      {data.mesVoyages.length}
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
          href={`/trips/${current.idVoyage}`}
          className="block rounded-xl border border-white/10 bg-[linear-gradient(160deg,rgba(20,184,166,.18),rgba(242,107,58,.12))] p-3.5 text-xs text-slate-200"
        >
          <span className="block text-[13px] font-semibold text-white">Voyage en cours</span>
          <span className="mt-1 block truncate">{current.titre}</span>
          {progress && (
            <>
              <ProgressBar percent={progress.percent} label="Avancement du voyage" className="mt-2.5 bg-white/10" />
              <span className="mt-1.5 block text-slate-400">Jour {progress.day} sur {progress.total}</span>
            </>
          )}
        </Link>
      )}
      <div className="flex items-center gap-2.5 rounded-[10px] bg-white/5 p-2.5">
        <UserAvatar name={name} />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-white">{name}</p>
          <p className="truncate text-[11.5px] text-slate-400">{moi.email}</p>
        </div>
      </div>
    </>
  );
}
