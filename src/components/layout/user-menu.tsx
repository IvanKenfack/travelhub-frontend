"use client";

import { useTransition } from "react";
import Link from "next/link";
import { LogOut, UserPen } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logoutAction } from "@/lib/auth/actions";
import { UserAvatar } from "./user-avatar";

/** Menu du compte sur mobile, où la barre latérale est masquée */
export function UserMenu({ name, email }: { name: string; email?: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Menu du compte" className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <UserAvatar name={name} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate text-sm font-semibold text-foreground">{name}</span>
            {email && <span className="block truncate font-normal">{email}</span>}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="py-2" render={<Link href="/profile" />}>
          <UserPen />
          Mon profil
        </DropdownMenuItem>
        <DropdownMenuItem disabled={pending} onClick={() => startTransition(() => logoutAction())} className="py-2">
          <LogOut />
          Déconnexion
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
