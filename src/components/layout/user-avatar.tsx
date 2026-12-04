import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.trim().slice(0, 2);
  return letters.toUpperCase();
}

export function UserAvatar({ name }: { name: string }) {
  return (
    <Avatar className="size-[34px]">
      <AvatarFallback className="bg-[linear-gradient(135deg,#f26b3a,#f59e0b)] text-xs font-bold text-white">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
