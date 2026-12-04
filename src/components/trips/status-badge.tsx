import { Badge } from "@/components/ui/badge";
import type { Statut } from "@/types/voyage";
import { STATUT_LABELS } from "@/lib/trips";
import { cn } from "@/lib/utils";

const COLORS: Record<Statut, string> = {
  "En cours": "bg-success-soft text-success",
  programmé: "bg-info-soft text-blue-700",
  Terminé: "bg-plum-soft text-violet-700",
};

export function StatusBadge({ statut, detail }: { statut: Statut; detail?: string }) {
  return (
    <Badge className={cn("h-[22px] gap-1.5 px-2.5 text-[11.5px] sm:h-[26px] sm:text-[13px] font-semibold", COLORS[statut])}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {STATUT_LABELS[statut]}
      {detail && ` · ${detail}`}
    </Badge>
  );
}
