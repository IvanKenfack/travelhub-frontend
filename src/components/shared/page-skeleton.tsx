import { Skeleton } from "@/components/ui/skeleton";

export function PageSkeleton({ label, blocks = 3, grid = false }: { label: string; blocks?: number; grid?: boolean }) {
  return (
    <div role="status" aria-label={label} className="space-y-6 [&_[data-slot=skeleton]]:rounded-xl [&_[data-slot=skeleton]]:bg-slate-200/70">
      <Skeleton className="h-14 w-72 max-w-full" />
      <div className={grid ? "grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5" : "space-y-3"}>
        {Array.from({ length: blocks }, (_, i) => (
          <Skeleton key={i} className={grid ? "aspect-square" : "h-24"} />
        ))}
      </div>
    </div>
  );
}