import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div role="status" aria-label="Chargement du tableau de bord" className="space-y-6 [&_[data-slot=skeleton]]:rounded-xl [&_[data-slot=skeleton]]:bg-slate-200/70">
      <Skeleton className="h-14 w-72 max-w-full" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-36 sm:h-44" />)}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <Skeleton className="h-80 lg:h-[370px]" />
        <Skeleton className="h-80 lg:h-[370px]" />
      </div>
    </div>
  );
}
