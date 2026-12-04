import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { IconTile } from "./icon-tile";

export function EmptyState({ icon, title, description, action }: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed bg-card px-6 py-16 text-center">
      <IconTile icon={icon} tone="teal" className="size-14 rounded-2xl [&_svg]:size-6" />
      <h2 className="text-[17px] font-semibold">{title}</h2>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      {action}
    </div>
  );
}
