import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityRow } from "@/components/activities/activity-row";
import { formatDay, formatShortDay } from "@/lib/format";
import type { Activite } from "@/types/activite";

const MAX_ACTIVITIES = 4;

export function ActivitiesCard({ activities, today }: { activities: (Activite & { ville: string })[]; today: string }) {
  return (
    <Card className="h-full [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="text-lg font-semibold sm:text-xl">Prochaines activités</CardTitle>
        <CardDescription className="sm:text-[15px]">{formatDay(today)}</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="py-6 text-center text-muted-foreground sm:text-base">Aucune activité à venir pour ce voyage.</p>
        ) : (
          <ul className="divide-y">
            {activities.slice(0, MAX_ACTIVITIES).map((activity) => (
              <ActivityRow
                key={activity.idActivite}
                activity={activity}
                place={activity.ville}
                when={activity.date === today ? "Aujourd’hui" : formatShortDay(activity.date)}
              />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
