"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Crumb {
  label: string;
  href: string;
}

function getCrumbs(pathname: string): Crumb[] {
  const [section, id, sub] = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Tableau de bord", href: "/tableau-de-bord" }];
    const pages: Record<string, string> = { profil: "Mon profil", destinations: "Destinations", activites: "Activités", galerie: "Galerie" };
  if (pages[section]) crumbs.push({ label: pages[section], href: `/${section}` });
  if (section !== "voyages") return crumbs;

  crumbs.push({ label: "Mes voyages", href: "/voyages" });
  if (id === "nouveau") crumbs.push({ label: "Nouveau voyage", href: "/voyages/nouveau" });
  else if (id) crumbs.push({ label: "Voyage", href: `/voyages/${id}` });
  if (sub === "modifier") crumbs.push({ label: "Modifier", href: pathname });
  if (sub === "destinations") crumbs.push({ label: "Destination", href: pathname });
  return crumbs;
}

export function Breadcrumbs() {
  const crumbs = getCrumbs(usePathname());

  return (
    <nav aria-label="Fil d’Ariane" className="flex items-center gap-2 text-sm whitespace-nowrap text-muted-foreground">
      {crumbs.map((crumb, i) => (
        <Fragment key={crumb.href}>
          {i > 0 && <ChevronRight aria-hidden className={cn("size-3.5", i === 1 && "max-xl:hidden")} />}
          {i === crumbs.length - 1 ? (
            <span aria-current="page" className="font-semibold text-foreground">{crumb.label}</span>
          ) : (
            // Le premier lien est aussi dans la barre latérale : masqué si la place manque
            <Link href={crumb.href} className={cn("hover:text-foreground", i === 0 && "max-xl:hidden")}>{crumb.label}</Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
