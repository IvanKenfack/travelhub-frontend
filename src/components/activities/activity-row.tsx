import type { ReactNode } from "react";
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
export function ActivityRow({ activity, when, place, actions }: { activity: Activite; when: string; place?: string; actions?: ReactNode }) {
  const { label, icon, tone } = CATEGORIES[activity.categorie];
  const cost = activity.cout > 0 ? formatMoney(activity.cout) : "Gratuit";

  return (
    <li className="flex items-center gap-3 py-3 sm:gap-3.5 sm:py-3.5 first:pt-0 last:pb-0">
      <IconTile icon={icon} tone={tone} className="size-[34px] sm:size-10 sm:[&_svg]:size-5" />
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 font-medium break-words sm:text-base">{activity.nom}</p>
        <p className="line-clamp-2 text-xs break-words text-muted-foreground sm:text-sm">{[label, place, cost].filter(Boolean).join(" · ")}</p>
      </div>
      <span className="text-xs font-semibold whitespace-nowrap text-muted-foreground sm:text-sm">{when}</span>
            {actions}
    </li>
  );
}
