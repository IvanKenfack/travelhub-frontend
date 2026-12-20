import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Images, Star } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getDashboard } from "@/lib/api/dashboard";
import { formatDateRange, plural } from "@/lib/format";
import { getImagesByTrip } from "@/lib/supabase/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Galerie · TravelHub" };

export default async function GalleryPage() {
  const { mesVoyages } = await getDashboard();
  const imagesByTrip = await getImagesByTrip(mesVoyages.map((trip) => trip.idVoyage));

  const trips = mesVoyages.filter((trip) => (imagesByTrip?.[trip.idVoyage]?.length ?? 0) > 0);
  const total = trips.reduce((sum, trip) => sum + (imagesByTrip?.[trip.idVoyage]?.length ?? 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Galerie" description={total > 0 ? plural(total, "photo") : undefined} />

      {!imagesByTrip ? (
        <p role="alert" className="rounded-xl border bg-card px-6 py-16 text-center text-muted-foreground">
          Les photos sont momentanément indisponibles. Réessayez plus tard.
        </p>
      ) : total === 0 ? (
        <EmptyState
          icon={Images}
          title="Aucune photo"
          description="Ajoutez des photos depuis la galerie d’un de vos voyages."
          action={
            <Link href="/voyages" className={cn(buttonVariants(), "mt-2 h-[38px] px-4")}>
              Voir mes voyages
            </Link>
          }
        />
      ) : (
        trips.map((trip) => {
          const images = imagesByTrip[trip.idVoyage];
          return (
            <section key={trip.idVoyage} aria-labelledby={`galerie-${trip.idVoyage}`} className="space-y-3">
              <div>
                <h2 id={`galerie-${trip.idVoyage}`} className="text-[17px] font-semibold">
                  <Link href={`/voyages/${trip.idVoyage}`} className="hover:underline">{trip.titre}</Link>
                </h2>
                <p className="text-sm text-muted-foreground">
                  {formatDateRange(trip.dateDebut, trip.dateFin)} · {plural(images.length, "photo")}
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {images.map((image, i) => (
                  <li key={image.id}>
                    <Link
                      href={`/voyages/${trip.idVoyage}`}
                      aria-label={`${trip.titre} — photo ${i + 1}${image.isCover ? " (couverture)" : ""}`}
                      className="relative block aspect-square overflow-hidden rounded-xl bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <Image src={image.url} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
                      {image.isCover && (
                        <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-white/90 text-primary">
                          <Star aria-hidden className="size-3.5 fill-current" />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}