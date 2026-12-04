import type { ReactNode } from "react";
import { Clock, Globe, Users, Wallet, type LucideIcon } from "lucide-react";
import { UserAvatar } from "@/components/layout/user-avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { daysBetween, formatMoney, plural } from "@/lib/format";
import type { VoyageDetail } from "@/types/voyage";

export function TripSummary({ trip }: { trip: VoyageDetail }) {
  const countries = [...new Set(trip.Destinations.map((d) => d.pays))];

  return (
    <Card className="[--card-spacing:--spacing(5)]">
      <CardHeader>
        <CardTitle className="text-[17px] font-semibold">Résumé</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="break-words whitespace-pre-line text-muted-foreground">{trip.description}</p>
        <dl className="space-y-3">
          <Row icon={Clock} label="Durée">{plural(daysBetween(trip.dateDebut, trip.dateFin) + 1, "jour")}</Row>
          <Row icon={Wallet} label="Coût des activités">{formatMoney(trip.coutTotal)}</Row>
          {countries.length > 0 && <Row icon={Globe} label="Pays">{countries.join(", ")}</Row>}
          <Row icon={Users} label="Voyageurs">{trip.participations.length}</Row>
        </dl>
        <ul aria-label="Voyageurs" className="space-y-2.5 border-t pt-4">
          {trip.participations.map(({ role, utilisateur }) => {
            const name = utilisateur.nom || utilisateur.username;
            return (
              <li key={utilisateur.idUtilisateur} className="flex items-center gap-2.5">
                <UserAvatar name={name} />
                <div className="min-w-0">
                  <p className="truncate font-medium">{name}</p>
                  <p className="text-xs text-muted-foreground">{role === "propriétaire" ? "Propriétaire" : "Participant"}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="flex items-center gap-2 whitespace-nowrap text-muted-foreground"><Icon className="size-4" />{label}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
}
