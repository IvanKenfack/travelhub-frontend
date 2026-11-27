import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 border-r p-4 md:block">Sidebar</aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center border-b px-6">Topbar</header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
