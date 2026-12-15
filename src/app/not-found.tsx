import type { Metadata } from "next";
import Link from "next/link";
import { House } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Page introuvable · TravelHub" };

// Adresses inconnues. Un voyage introuvable a sa propre page : voyages/[id]/not-found.tsx
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background bg-[radial-gradient(circle_at_50%_30%,var(--primary-soft),transparent_60%)] px-6 py-12 text-center">
      <Brand />
      <p
        aria-hidden
        className="mt-8 bg-[linear-gradient(135deg,#0e7c7b,#14b8a6_50%,#f26b3a)] bg-clip-text text-[110px] leading-none font-extrabold tracking-tighter text-transparent sm:text-[150px]"
      >
        404
      </p>
      <h1 className="mt-6 text-[26px] leading-tight font-bold tracking-tight">Destination inconnue</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        La page que vous cherchez n’existe pas ou a été déplacée. Peut-être est-il temps de planifier un nouveau voyage ?
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <Link href="/tableau-de-bord" className={cn(buttonVariants(), "h-11 px-5")}>
          <House />
          Tableau de bord
        </Link>
        <Link href="/voyages" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card px-5")}>
          Mes voyages
        </Link>
      </div>
    </main>
  );
}
