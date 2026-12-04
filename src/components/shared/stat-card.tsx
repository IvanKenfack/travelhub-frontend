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
    <Card className="gap-2.5 px-4 py-[18px] sm:gap-3 sm:px-6 sm:py-6">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-muted-foreground sm:text-[15px]">{label}</p>
        <IconTile icon={icon} tone={tone} className="sm:size-11 sm:[&_svg]:size-5" />
      </div>
      <p className="text-[26px] leading-tight font-bold tracking-tight sm:text-[32px]">{value}</p>
      <p className="text-xs text-muted-foreground sm:text-sm">{hint}</p>
    </Card>
  );
}
