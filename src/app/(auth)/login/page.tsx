import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginHero } from "@/components/auth/auth-hero";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Connexion · TravelHub" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <AuthShell hero={<LoginHero />}>
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Bon retour 👋</h2>
          <p className="text-slate-500">Connectez-vous à votre compte TravelHub.</p>
        </div>

        <LoginForm next={next} />

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>ou</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <p className="text-center text-sm text-slate-500">
          Pas encore de compte ?{" "}
          <Link href="/register" className="font-semibold text-teal-700 hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}