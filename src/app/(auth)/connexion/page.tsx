import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginHero } from "@/components/auth/auth-hero";
import { LoginForm } from "@/components/auth/login-form";
import { safePath } from "@/lib/auth/safe-path";

export const metadata: Metadata = { title: "Connexion · TravelHub" };

export default async function LoginPage({
  searchParams,
}: {
  // next et expired : paramètres des anciennes adresses anglaises (/login?next=…&expired=1)
  searchParams: Promise<{ suivant?: string; expiree?: string; next?: string; expired?: string }>;
}) {
  const params = await searchParams;
  const nextPath = safePath(params.suivant ?? params.next);
  const expiree = params.expiree ?? params.expired;

  return (
    <AuthShell hero={<LoginHero />}>
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Bon retour 👋</h2>
          <p className="text-slate-500">Connectez-vous à votre compte TravelHub.</p>
        </div>

        {expiree === "1" && (
          <div role="status" className="flex gap-3 rounded-lg border border-warning-border bg-warning-soft px-4 py-3 text-sm text-warning">
            <Clock className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="font-semibold">Votre session a expiré.</p>
              <p>
                Pour votre sécurité, veuillez vous reconnecter.
                {nextPath && (
                  <>
                    {" "}Vous serez redirigé vers <code className="break-all">{nextPath}</code>.
                  </>
                )}
              </p>
            </div>
          </div>
        )}

        <LoginForm next={nextPath} />

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>ou</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <p className="text-center text-sm text-slate-500">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="font-semibold text-teal-700 hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
