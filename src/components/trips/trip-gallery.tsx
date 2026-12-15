"use client";

import { useRef, useState, useTransition, type ChangeEvent } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Star, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { deleteTripImageAction, setTripCoverAction, uploadTripImageAction } from "@/app/(dashboard)/voyages/[id]/actions";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { plural } from "@/lib/format";
import { IMAGE_TYPES, validateImage } from "@/lib/validation/image";
import type { ImageVoyage } from "@/types/image";

interface TripGalleryProps {
  tripId: number;
  titre: string;
  /** null : Supabase est indisponible */
  images: ImageVoyage[] | null;
  canEdit: boolean;
}

export function TripGallery({ tripId, titre, images, canEdit }: TripGalleryProps) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, startUpload] = useTransition();
  const [openId, setOpenId] = useState<string | null>(null);
  const openIndex = images?.findIndex((image) => image.id === openId) ?? -1;

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    event.target.value = ""; // permet de choisir de nouveau le même fichier

    startUpload(async () => {
      let added = 0;
      // Une requête par photo, à cause de la taille maximale d'une requête
      for (const file of files) {
        let error = validateImage(file);
        if (!error) {
          const formData = new FormData();
          formData.set("image", file);
          ({ error } = await uploadTripImageAction(tripId, formData));
        }
        if (error) toast.error(`${file.name} : ${error}`);
        else added++;
      }
      if (added > 0) toast.success(added === 1 ? "Photo ajoutée." : `${added} photos ajoutées.`);
    });
  }

  return (
    <Card className="[--card-spacing:--spacing(5)]">
      <CardHeader>
        <CardTitle className="text-[17px] font-semibold">Galerie</CardTitle>
        <CardDescription>{images ? plural(images.length, "photo") : "Photos du voyage"}</CardDescription>
        {canEdit && images && (
          <CardAction>
            <input
              ref={input}
              type="file"
              accept={IMAGE_TYPES.join(",")}
              multiple
              onChange={handleFiles}
              className="hidden"
              aria-label="Choisir des photos"
            />
            <Button variant="outline" className="h-9 bg-card px-3" disabled={uploading} onClick={() => input.current?.click()}>
              {uploading ? <Loader2 className="animate-spin" /> : <Upload />}
              {uploading ? "Envoi…" : "Ajouter"}
            </Button>
          </CardAction>
        )}
      </CardHeader>

      <CardContent>
        {!images ? (
          <p role="alert" className="py-4 text-center text-muted-foreground">
            Les photos sont momentanément indisponibles.
          </p>
        ) : images.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center text-muted-foreground">
            <ImagePlus aria-hidden className="size-6" />
            <p>{canEdit ? "Ajoutez vos premières photos." : "Aucune photo pour l’instant."}</p>
            {canEdit && <p className="text-xs">JPG, PNG ou WebP · 4 Mo maximum</p>}
          </div>
        ) : (
          <ul className="grid grid-cols-3 gap-2.5">
            {images.map((image, i) => (
              <li key={image.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(image.id)}
                  aria-label={`Agrandir la photo ${i + 1}${image.isCover ? " (couverture)" : ""}`}
                  className="relative block aspect-square w-full overflow-hidden rounded-xl bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Image src={image.url} alt="" fill sizes="(min-width: 1280px) 130px, 33vw" className="object-cover" />
                  {image.isCover && (
                    <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-white/90 text-primary">
                      <Star aria-hidden className="size-3.5 fill-current" />
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      {images && openIndex >= 0 && (
        <PhotoDialog
          key={images[openIndex].id}
          tripId={tripId}
          image={images[openIndex]}
          title={`${titre} — photo ${openIndex + 1} sur ${images.length}`}
          canEdit={canEdit}
          onClose={() => setOpenId(null)}
        />
      )}
    </Card>
  );
}

function PhotoDialog({ tripId, image, title, canEdit, onClose }: {
  tripId: number;
  image: ImageVoyage;
  title: string;
  canEdit: boolean;
  onClose: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  function run(action: typeof setTripCoverAction, success: string) {
    startTransition(async () => {
      const { error } = await action(tripId, image.id);
      if (error) {
        toast.error(error);
        return;
      }
      toast.success(success);
      onClose();
    });
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !pending && onClose()}>
      <DialogContent className="sm:max-w-3xl">
        <DialogTitle className="pr-8 text-base font-semibold break-words">{title}</DialogTitle>
        <div className="relative h-[60dvh] overflow-hidden rounded-lg bg-muted">
          <Image src={image.url} alt={title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-contain" />
        </div>
        {canEdit && (
          <div className="flex flex-wrap justify-end gap-2.5">
            {!image.isCover && (
              <Button variant="outline" className="h-[38px] px-4" disabled={pending} onClick={() => run(setTripCoverAction, "Couverture modifiée.")}>
                <Star />
                Définir comme couverture
              </Button>
            )}
            <Button
              variant="destructive"
              className="h-[38px] px-4"
              disabled={pending}
              onClick={() => (confirming ? run(deleteTripImageAction, "Photo supprimée.") : setConfirming(true))}
            >
              {pending ? <Loader2 className="animate-spin" /> : <Trash2 />}
              {confirming ? "Confirmer la suppression" : "Supprimer"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
