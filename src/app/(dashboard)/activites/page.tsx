import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ChevronRight } from "lucide-react";
import { ActivityRow } from "@/components/activities/activity-row";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getDashboard } from "@/lib/api/dashboard";
import { formatMoney, formatShortDay, plural, todayIso } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Activite } from "@/types/activite";

export const metadata: Metadata = { title: "Activités · TravelHub" };

interface ActivityEntry {
  activity: Activite;
  ville: string;
  destinationHref: string;
}

export default async function ActivitiesPage() {
  const { mesVoyages } = await getDashboard();

  const entries: ActivityEntry[] = mesVoyages.flatMap((trip) =>
    trip.Destinations.flatMap((destination) =>
      destination.Activite.map((activity) => ({
        activity,
        ville: destination.ville,
        destinationHref: `/voyages/${trip.idVoyage}/destinations/${destination.idDestination}`,
      })),
    ),
  );
  entries.sort((a, b) => a.activity.date.localeCompare(b.activity.date));

  const today = todayIso();
  const upcoming = entries.filter((entry) => entry.activity.date >= today);
  const past = entries.filter((entry) => entry.activity.date < today).reverse();
  const totalCost = entries.reduce((sum, entry) => sum + entry.activity.cout, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activités"
        description={entries.length > 0 ? `${plural(entries.length, "activité")} · ${formatMoney(totalCost)} au total` : undefined}
      />

      {entries.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="Aucune activité"
          description="Ajoutez des activités depuis la page d’une destination."
          action={
            <Link href="/destinations" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>
              Voir mes destinations
            </Link>
          }
        />
      ) : (
        <>
          <ActivitySection id="a-venir" title="À venir" entries={upcoming} empty="Aucune activité à venir." />
          {past.length > 0 && <ActivitySection id="passees" title="Passées" entries={past} />}
        </>
      )}
    </div>
  );
}

function ActivitySection({ id, title, entries, empty }: { id: string; title: string; entries: ActivityEntry[]; empty?: string }) {
  return (
    <section aria-labelledby={id} className="space-y-4 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
      <h2 id={id} className="text-[17px] font-semibold">
        {title} <span className="text-sm font-normal text-muted-foreground">({entries.length})</span>
      </h2>
      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="divide-y">
          {entries.map(({ activity, ville, destinationHref }) => (
            <ActivityRow
              key={activity.idActivite}
              activity={activity}
              when={formatShortDay(activity.date)}
              place={ville}
              actions={
                <Link
                  href={destinationHref}
                  aria-label={`Voir la destination de « ${activity.nom} »`}
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <ChevronRight className="size-4" />
                </Link>
              }
            />
          ))}
        </ul>
      )}
    </section>
  );
}