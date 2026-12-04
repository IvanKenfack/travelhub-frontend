import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Dégradés du prototype, en attendant les photos Supabase
const COVERS = [
  "radial-gradient(circle at 75% 25%, #ffd6a5 0 8%, transparent 9%), linear-gradient(180deg, #f9a8d4 0%, #fb7185 38%, #7c3aed 75%, #1e1b4b 100%)",
  "radial-gradient(circle at 20% 25%, #fff 0 5%, transparent 6%), linear-gradient(180deg, #93c5fd, #60a5fa 40%, #166534 72%, #052e16 100%)",
  "radial-gradient(ellipse at 30% 20%, rgba(52,211,153,.75), transparent 45%), radial-gradient(ellipse at 75% 30%, rgba(129,140,248,.7), transparent 45%), linear-gradient(180deg, #0f172a, #1e3a8a 60%, #e2e8f0 100%)",
  "radial-gradient(circle at 25% 30%, #fff7cc 0 7%, transparent 8%), linear-gradient(170deg, #fde68a 0%, #fb923c 40%, #0ea5e9 70%, #075985 100%)",
  "radial-gradient(circle at 70% 30%, #fff1c1 0 9%, transparent 10%), linear-gradient(180deg, #fdba74 0%, #ea580c 45%, #9a3412 75%, #431407 100%)",
];

/** Un voyage garde toujours le même dégradé, choisi selon son id */
export function TripCover({ tripId, mountains = false, className, children }: {
  tripId: string | number;
  mountains?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ background: COVERS[Number(tripId) % COVERS.length] }}>
      {mountains && (
        <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[55%] w-full">
          <path d="M0 120 L0 70 L60 40 L110 75 L170 25 L240 80 L300 45 L360 72 L400 55 L400 120Z" fill="rgba(0,0,0,.3)" />
          <path d="M0 120 L0 95 L80 70 L150 98 L230 66 L310 100 L400 80 L400 120Z" fill="rgba(0,0,0,.45)" />
        </svg>
      )}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,.55))]" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
