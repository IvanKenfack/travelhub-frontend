import Link from "next/link";
import { Compass } from "lucide-react";

export function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5 text-[17px] font-bold tracking-tight">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-[linear-gradient(135deg,#14b8a6,#0e7c7b_55%,#f26b3a)] text-white">
        <Compass className="size-5" />
      </span>
      TravelHub
    </Link>
  );
}
