import type { ReactNode } from "react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        {/* pb-28 : espace pour la barre de navigation mobile */}
        <main className="flex-1 px-4 pt-6 pb-28 sm:px-8 lg:pt-7 lg:pb-10">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
