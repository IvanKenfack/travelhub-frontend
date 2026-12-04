import { Skeleton } from "@/components/ui/skeleton";

export default function TripsLoading() {
  return (
    <div role="status" aria-label="Chargement" className="space-y-6 [&_[data-slot=skeleton]]:rounded-xl [&_[data-slot=skeleton]]:bg-slate-200/70">
      <Skeleton className="h-14 w-72 max-w-full" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-72" />)}
      </div>
    </div>
  );
}
