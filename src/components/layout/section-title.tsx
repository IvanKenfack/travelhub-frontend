"use client";

import { usePathname } from "next/navigation";

export function SectionTitle() {
  const pathname = usePathname();
  return <p className="text-sm font-semibold">{pathname.startsWith("/trips") ? "Mes voyages" : "Tableau de bord"}</p>;
}
