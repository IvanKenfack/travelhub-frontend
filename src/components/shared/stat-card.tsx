import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconTile, type Tone } from "./icon-tile";

export function StatCard({ icon, tone, label, value, hint }: {
  icon: LucideIcon;
  tone: Tone;
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <Card className="gap-2.5 px-4 py-[18px] sm:px-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
        <IconTile icon={icon} tone={tone} />
      </div>
      <p className="text-[26px] leading-tight font-bold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </Card>
  );
}
