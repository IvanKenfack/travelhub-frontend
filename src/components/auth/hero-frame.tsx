import type { ReactNode } from "react";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroFrameProps {
  className: string;
  mountains: { back: string; front: string };
  decoration?: ReactNode;
  footer: string;
  children: ReactNode;
}

export function HeroFrame({ className, mountains, decoration, footer, children }: HeroFrameProps) {
  return (
    <aside className={cn("relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between", className)}>
      {decoration}

      <svg aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 w-full" viewBox="0 0 800 600" preserveAspectRatio="none">
        <polygon points="0,420 270,260 490,420 760,170 800,200 800,600 0,600" fill={mountains.back} />
        <polygon points="0,560 360,440 670,580 800,520 800,600 0,600" fill={mountains.front} />
      </svg>

      <div className="relative flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-white/20 backdrop-blur">
          <Compass className="size-5" />
        </span>
        <span className="text-xl font-bold">TravelHub</span>
      </div>

      <div className="relative max-w-xl space-y-6">{children}</div>

      <p className="relative text-sm text-white/70">{footer}</p>
    </aside>
  );
}