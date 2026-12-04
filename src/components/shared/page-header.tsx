import type { ReactNode } from "react";

export function PageHeader({ title, description, action }: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[26px] leading-tight font-bold tracking-tight sm:text-[32px]">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground sm:mt-1.5 sm:text-base">{description}</p>}
      </div>
      {action}
    </div>
  );
}
