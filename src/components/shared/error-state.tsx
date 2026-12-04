"use client";

import { CircleAlert, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconTile } from "./icon-tile";

export function ErrorState({ title = "Une erreur est survenue", description, onRetry }: {
  title?: string;
  description: string;
  onRetry: () => void;
}) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-xl border bg-card px-6 py-16 text-center">
      <IconTile icon={CircleAlert} tone="red" className="size-14 rounded-2xl [&_svg]:size-6" />
      <h2 className="text-[17px] font-semibold">{title}</h2>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      <Button onClick={onRetry} className="mt-2 h-[38px] px-4">
        <RefreshCw />
        Réessayer
      </Button>
    </div>
  );
}
