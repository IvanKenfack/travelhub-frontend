import Link from "next/link";
import { CalendarDays, House, MapPin, Plane, Plus } from "lucide-react";
import { NavLink } from "./nav-link";

const itemClass = "flex flex-col items-center gap-1 py-2 text-[11px] font-medium text-muted-foreground";

export function MobileNav() {
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <NavLink href="/tableau-de-bord" className={itemClass} activeClassName="text-primary">
        <House className="size-5" />
        Accueil
      </NavLink>
      <NavLink href="/voyages" className={itemClass} activeClassName="text-primary">
        <Plane className="size-5" />
        Voyages
      </NavLink>
      <Link
        href="/voyages/nouveau"
        aria-label="Nouveau voyage"
        className="-mt-5 grid size-[46px] place-items-center justify-self-center rounded-[14px] bg-primary text-primary-foreground shadow-[0_10px_20px_-8px_rgba(14,124,123,.8)]"
      >
        <Plus className="size-5" />
      </Link>
      <NavLink href="/destinations" className={itemClass} activeClassName="text-primary">
        <MapPin className="size-5" />
        Destinations
      </NavLink>
      <NavLink href="/activites" className={itemClass} activeClassName="text-primary">
        <CalendarDays className="size-5" />
        Activités
      </NavLink>
    </nav>
  );
}