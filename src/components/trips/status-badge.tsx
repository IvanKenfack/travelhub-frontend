import { Badge } from "@/components/ui/badge";
import type { Statut } from "@/types/voyage";
import { cn } from "@/lib/utils";

const STATUTS: Record<Statut, { label: string; className: string }> = {
  "En cours": { label: "En cours", className: "bg-success-soft text-success" },
  programmé: { label: "Planifié", className: "bg-info-soft text-blue-700" },
  Terminé: { label: "Terminé", className: "bg-plum-soft text-violet-700" },
};

export function StatusBadge({ statut, detail }: { statut: Statut; detail?: string }) {
  const { label, className } = STATUTS[statut];
  return (
    <Badge className={cn("h-[22px] gap-1.5 px-2.5 text-[11.5px] font-semibold", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {label}
      {detail && ` · ${detail}`}
    </Badge>
  );
}
