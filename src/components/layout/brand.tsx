import Link from "next/link";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function Brand({ large = false }: { large?: boolean }) {
  return (
    <Link href="/tableau-de-bord" className={cn("flex items-center gap-2.5 text-[17px] font-bold tracking-tight", large && "gap-3 text-xl")}>
      <span
        className={cn(
          "grid size-[34px] place-items-center rounded-[10px] bg-[linear-gradient(135deg,#14b8a6,#0e7c7b_55%,#f26b3a)] text-white",
          large && "size-10 rounded-xl",
        )}
      >
        <Compass className={large ? "size-6" : "size-5"} />
      </span>
      TravelHub
    </Link>
  );
}
