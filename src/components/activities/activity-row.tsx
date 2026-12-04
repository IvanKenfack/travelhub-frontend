import { Dumbbell, Landmark, Utensils, type LucideIcon } from "lucide-react";
import { IconTile, type Tone } from "@/components/shared/icon-tile";
import { formatMoney } from "@/lib/format";
import type { Activite, Categorie } from "@/types/activite";

const CATEGORIES: Record<Categorie, { label: string; icon: LucideIcon; tone: Tone }> = {
  gastronomie: { label: "Gastronomie", icon: Utensils, tone: "coral" },
  sport: { label: "Sport", icon: Dumbbell, tone: "teal" },
  tourisme: { label: "Tourisme", icon: Landmark, tone: "blue" },
};

/** À placer dans une <ul className="divide-y"> */
export function ActivityRow({ activity, when, place }: { activity: Activite; when: string; place?: string }) {
  const { label, icon, tone } = CATEGORIES[activity.categorie];
  const cost = activity.cout > 0 ? formatMoney(activity.cout) : "Gratuit";

  return (
    <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
      <IconTile icon={icon} tone={tone} className="size-[34px]" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{activity.nom}</p>
        <p className="truncate text-xs text-muted-foreground">{[label, place, cost].filter(Boolean).join(" · ")}</p>
      </div>
      <span className="text-xs font-semibold whitespace-nowrap text-muted-foreground">{when}</span>
    </li>
  );
}
