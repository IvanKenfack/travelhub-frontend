"use client";

import { useState, useTransition, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteTripAction } from "@/app/(dashboard)/voyages/actions";
import { IconTile } from "@/components/shared/icon-tile";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CONFIRMATION = "SUPPRIMER";

interface DeleteTripDialogProps {
  tripId: number;
  titre: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Page à afficher ensuite, si la page actuelle est celle du voyage supprimé */
  redirectTo?: string;
}

export function DeleteTripDialog({ tripId, titre, open, onOpenChange, redirectTo }: DeleteTripDialogProps) {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  function changeOpen(next: boolean) {
    if (pending) return; // ne pas fermer pendant la suppression
    setConfirmation("");
    setError(undefined);
    onOpenChange(next);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (confirmation !== CONFIRMATION) return;

    startTransition(async () => {
      const result = await deleteTripAction(tripId);
      if (result.error) {
        setError(result.error);
        return;
      }
      toast.success(`« ${titre} » a été supprimé.`);
      onOpenChange(false);
      if (redirectTo) router.push(redirectTo);
    });
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="flex gap-3.5">
            <IconTile icon={Trash2} tone="red" className="size-11" />
            <div className="min-w-0 space-y-1.5">
              <DialogTitle className="text-[17px] font-semibold">Supprimer ce voyage ?</DialogTitle>
              <DialogDescription className="break-words">
                « <strong className="font-semibold text-foreground">{titre}</strong> », ses destinations et leurs
                activités seront supprimés. Cette action est irréversible.
              </DialogDescription>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmation">
              <span>Tapez <code>{CONFIRMATION}</code> pour confirmer</span>
            </Label>
            <Input
              id="confirmation"
              autoComplete="off"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              className="h-10"
            />
          </div>

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" className="h-[38px] bg-card px-4" />} disabled={pending}>
              Annuler
            </DialogClose>
            <Button
              type="submit"
              disabled={pending || confirmation !== CONFIRMATION}
              className="h-[38px] bg-destructive px-4 text-white hover:bg-destructive/90"
            >
              {pending ? <Loader2 className="animate-spin" /> : <Trash2 />}
              Supprimer définitivement
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
