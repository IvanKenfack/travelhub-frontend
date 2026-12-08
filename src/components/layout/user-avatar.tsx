import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.trim().slice(0, 2);
  return letters.toUpperCase();
}

export function UserAvatar({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <Avatar className={large ? "size-10" : "size-[34px]"}>
      <AvatarFallback className={cn("bg-[linear-gradient(135deg,#0d9488,#115e59)] text-xs font-bold text-white", large && "text-sm")}>
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
