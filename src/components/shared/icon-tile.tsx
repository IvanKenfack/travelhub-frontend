import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  teal: "bg-primary-soft text-primary",
  blue: "bg-info-soft text-info",
  coral: "bg-coral-soft text-coral",
  plum: "bg-plum-soft text-plum",
  red: "bg-destructive/10 text-destructive",
};

export type Tone = keyof typeof TONES;

export function IconTile({ icon: Icon, tone, className }: { icon: LucideIcon; tone: Tone; className?: string }) {
  return (
    <span className={cn("grid size-[38px] shrink-0 place-items-center rounded-[10px]", TONES[tone], className)}>
      <Icon className="size-4" />
    </span>
  );
}
