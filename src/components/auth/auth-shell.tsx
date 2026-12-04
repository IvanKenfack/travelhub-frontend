import type { ReactNode } from "react";
import { Compass } from "lucide-react";

export function AuthShell({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {hero}
      <main className="flex flex-col items-center justify-center bg-white px-6 py-12">
        <div className="mb-10 flex items-center gap-2 lg:hidden">
          <Compass className="size-6 text-teal-700" />
          <span className="text-xl font-bold">TravelHub</span>
        </div>
        {children}
      </main>
    </div>
  );
}