import { Dumbbell, Landmark, Utensils, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IconTile, type Tone } from "@/components/shared/icon-tile";
import { formatDay, formatMoney, formatShortDay } from "@/lib/format";
import type { Activite, Categorie } from "@/types/activite";

const CATEGORIES: Record<Categorie, { label: string; icon: LucideIcon; tone: Tone }> = {
  gastronomie: { label: "Gastronomie", icon: Utensils, tone: "coral" },
  sport: { label: "Sport", icon: Dumbbell, tone: "teal" },
  tourisme: { label: "Tourisme", icon: Landmark, tone: "blue" },
};

const MAX_ACTIVITIES = 4;

export function ActivitiesCard({ activities, today }: { activities: (Activite & { ville: string })[]; today: string }) {
  return (
    <Card className="h-full [--card-spacing:--spacing(5)]">
      <CardHeader>
        <CardTitle className="text-[17px] font-semibold">Prochaines activités</CardTitle>
        <CardDescription>{formatDay(today)}</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="py-6 text-center text-muted-foreground">Aucune activité à venir pour ce voyage.</p>
        ) : (
          <ul className="divide-y">
            {activities.slice(0, MAX_ACTIVITIES).map((activity) => {
              const { label, icon, tone } = CATEGORIES[activity.categorie];
              return (
                <li key={activity.idActivite} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <IconTile icon={icon} tone={tone} className="size-[34px]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{activity.nom}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {label} · {activity.ville} · {activity.cout > 0 ? formatMoney(activity.cout) : "Gratuit"}
                    </p>
                  </div>
                  <span className="text-xs font-semibold whitespace-nowrap text-muted-foreground">
                    {activity.date === today ? "Aujourd’hui" : formatShortDay(activity.date)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
