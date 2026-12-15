import Link from "next/link";
import { CalendarClock, MapPin, Plane, Plus, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IconTile, type Tone } from "@/components/shared/icon-tile";

interface Action {
  href: string;
  label: string;
  icon: LucideIcon;
  tone: Tone;
}

export function QuickActions({ currentTripId, nextTripId }: { currentTripId?: string; nextTripId?: string }) {
  const actions: Action[] = [
    { href: "/voyages/nouveau", label: "Nouveau voyage", icon: Plus, tone: "teal" },
    { href: "/voyages", label: "Mes voyages", icon: Plane, tone: "blue" },
  ];
  if (currentTripId) actions.push({ href: `/voyages/${currentTripId}`, label: "Voyage en cours", icon: MapPin, tone: "coral" });
  if (nextTripId) actions.push({ href: `/voyages/${nextTripId}`, label: "Prochain départ", icon: CalendarClock, tone: "plum" });

  return (
    <Card className="h-full [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="text-lg font-semibold sm:text-xl">Actions rapides</CardTitle>
        <CardDescription className="sm:text-[15px]">Accès direct aux fonctionnalités</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        {actions.map(({ href, label, icon, tone }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-col gap-2.5 rounded-xl border p-3.5 text-[13px] sm:gap-3 sm:p-4 sm:text-[15px] font-semibold outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <IconTile icon={icon} tone={tone} className="sm:size-11 sm:[&_svg]:size-5" />
            {label}
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
