"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href: string;
}

function getCrumbs(pathname: string): Crumb[] {
  const [section, id, sub] = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Tableau de bord", href: "/dashboard" }];
  if (section !== "trips") return crumbs;

  crumbs.push({ label: "Mes voyages", href: "/trips" });
  if (id === "new") crumbs.push({ label: "Nouveau voyage", href: "/trips/new" });
  else if (id) crumbs.push({ label: "Voyage", href: `/trips/${id}` });
  if (sub === "edit") crumbs.push({ label: "Modifier", href: pathname });
  if (sub === "destinations") crumbs.push({ label: "Destination", href: pathname });
  return crumbs;
}

export function Breadcrumbs() {
  const crumbs = getCrumbs(usePathname());

  return (
    <nav aria-label="Fil d’Ariane" className="flex items-center gap-2 text-sm whitespace-nowrap text-muted-foreground">
      {crumbs.map((crumb, i) => (
        <Fragment key={crumb.href}>
          {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
          {i === crumbs.length - 1 ? (
            <span aria-current="page" className="font-semibold text-foreground">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="hover:text-foreground">{crumb.label}</Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
