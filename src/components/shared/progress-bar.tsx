import { cn } from "@/lib/utils";

export function ProgressBar({ percent, label, className, barClassName }: {
  percent: number;
  label: string;
  className?: string;
  barClassName?: string;
}) {
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("block h-[7px] overflow-hidden rounded-full bg-muted", className)}
    >
      <span
        className={cn("block h-full rounded-full bg-[linear-gradient(90deg,#14b8a6,#0e7c7b)]", barClassName)}
        style={{ width: `${percent}%` }}
      />
    </span>
  );
}
