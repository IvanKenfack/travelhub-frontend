import type { Metadata } from "next";
import { ProfileForm } from "@/components/profile/profile-form";
import { PageHeader } from "@/components/shared/page-header";
import { getMe } from "@/lib/api/users";

export const metadata: Metadata = { title: "Mon profil · TravelHub" };

export default async function ProfilePage() {
  const me = await getMe();

  return (
    <div className="space-y-6">
      <PageHeader title="Mon profil" description="Modifiez vos informations personnelles et votre mot de passe." />
      <ProfileForm user={me} />
    </div>
  );
}
