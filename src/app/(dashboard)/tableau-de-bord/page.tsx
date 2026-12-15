import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Plane, Plus, Wallet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ActivitiesCard } from "@/components/dashboard/activities-card";
import { CurrentTripCard } from "@/components/dashboard/current-trip-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { UpcomingTrips } from "@/components/dashboard/upcoming-trips";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { getDashboard } from "@/lib/api/dashboard";
import { summarizeTrips } from "@/lib/dashboard";
import { getTripCovers } from "@/lib/supabase/images";
import { daysBetween, formatMoney, plural, todayIso } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Tableau de bord · TravelHub" };

export default async function DashboardPage() {
  const { moi, mesVoyages } = await getDashboard();
  const today = todayIso();
  const { current, upcoming, nextActivities, stats } = summarizeTrips(mesVoyages, today);
  const covers = await getTripCovers(mesVoyages.map((trip) => trip.idVoyage));

  const firstName = moi.nom.trim().split(/\s+/)[0] || moi.username;
  const daysLeft = upcoming[0] && daysBetween(today, upcoming[0].dateDebut);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Bonjour ${firstName} 👋`}
        description={
          <>
            Voici un aperçu de vos voyages.
            {daysLeft !== undefined && (
              <>
                {" "}Votre prochain départ est{" "}
                <strong className="font-semibold text-foreground">
                  {daysLeft === 0 ? "aujourd’hui" : `dans ${plural(daysLeft, "jour")}`}
                </strong>.
              </>
            )}
          </>
        }
      />

      {mesVoyages.length === 0 ? (
        <EmptyState
          icon={Plane}
          title="Aucun voyage pour l’instant"
          description="Créez votre premier voyage pour planifier vos destinations et vos activités."
          action={
            <Link href="/voyages/nouveau" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>
              <Plus />
              Créer un voyage
            </Link>
          }
        />
      ) : (
        <div className="flex flex-col gap-5">
          <section aria-label="Statistiques" className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            <StatCard icon={Plane} tone="teal" label="Voyages" value={stats.trips} hint={`${upcoming.length} à venir`} />
            <StatCard icon={MapPin} tone="blue" label="Destinations" value={stats.destinations} hint={`dans ${stats.countries} pays`} />
            <StatCard icon={Calendar} tone="coral" label="Activités" value={stats.activities} hint={`${stats.upcomingActivities} à venir`} />
            <StatCard icon={Wallet} tone="plum" label="Coût total" value={formatMoney(stats.cost)} hint="de vos activités" />
          </section>

          {current && (
            // Sur mobile, le voyage en cours passe avant les statistiques
            <section aria-label="Voyage en cours" className="order-first grid gap-5 xl:order-none xl:grid-cols-[1.65fr_1fr]">
              <CurrentTripCard trip={current} cover={covers[current.idVoyage]} today={today} />
              <ActivitiesCard activities={nextActivities} today={today} />
            </section>
          )}

          <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
            <UpcomingTrips trips={upcoming} covers={covers} today={today} />
            <QuickActions currentTripId={current?.idVoyage} nextTripId={upcoming[0]?.idVoyage} />
          </div>
        </div>
      )}
    </div>
  );
}
