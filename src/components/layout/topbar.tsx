import { Suspense } from "react";
import Form from "next/form";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";
import { getLayoutData } from "./layout-data";
import { Breadcrumbs } from "./breadcrumbs";
import { UserMenu } from "./user-menu";

export function Topbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card/80 px-4 backdrop-blur-md sm:px-8">
      <div className="lg:hidden">
        <Brand />
      </div>
      <div className="hidden shrink-0 lg:block">
        <Breadcrumbs />
      </div>

      <Form action="/voyages" role="search" className="relative ml-auto hidden w-80 min-w-0 md:block">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input type="search" name="q" aria-label="Rechercher un voyage" placeholder="Rechercher un voyage…" className="h-[38px] bg-card pl-9" />
      </Form>

      <Link href="/voyages/nouveau" className={cn(buttonVariants(), "hidden h-[38px] px-4 lg:inline-flex")}>
        <Plus />
        Nouveau voyage
      </Link>

      <div className="ml-auto flex md:ml-0 lg:hidden">
        <Suspense fallback={<Skeleton className="size-[34px] rounded-full" />}>
          <MobileAccount />
        </Suspense>
      </div>
    </header>
  );
}

async function MobileAccount() {
  const data = await getLayoutData();
  // Même si l'API est en panne, la déconnexion doit rester possible
  return <UserMenu name={data ? data.moi.nom || data.moi.username : "Mon compte"} email={data?.moi.email} />;
}
