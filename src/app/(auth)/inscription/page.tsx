import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterHero } from "@/components/auth/auth-hero";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Inscription · TravelHub" };

export default function RegisterPage() {
  return (
    <AuthShell hero={<RegisterHero />}>
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Créer un compte</h2>
          <p className="text-slate-500">Quelques informations et c’est parti.</p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-slate-500">
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="font-semibold text-teal-700 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}