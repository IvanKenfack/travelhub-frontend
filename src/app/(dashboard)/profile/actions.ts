"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/errors";
import { checkPassword, getMe, updateUser } from "@/lib/api/users";
import { readProfileForm, validateProfile, type ProfileFieldErrors, type ProfileInput } from "@/lib/validation/profile";

export interface ProfileFormState {
  error?: string;
  fieldErrors?: ProfileFieldErrors;
  saved?: boolean;
}

// Champs Django → champs du formulaire
const FIELD_MAP: Record<string, keyof ProfileInput> = {
  username: "username",
  nom: "nom",
  email: "email",
  password: "newPassword",
};

export async function updateProfileAction(formData: FormData): Promise<ProfileFormState> {
  // Revalidé ici : la validation du navigateur peut être contournée
  const { data, errors } = validateProfile(readProfileForm(formData));
  if (!data) return { fieldErrors: errors };

  try {
    const me = await getMe();

    if (data.newPassword && !(await checkPassword(me.username, data.currentPassword))) {
      return { fieldErrors: { currentPassword: "Mot de passe incorrect." } };
    }

    await updateUser(me.idUtilisateur, {
      nom: data.nom,
      username: data.username,
      email: data.email,
      ...(data.newPassword ? { password: data.newPassword } : {}),
    });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error; // laisse passer redirect()
    const fieldErrors: ProfileFieldErrors = {};
    for (const [key, message] of Object.entries(error.fieldErrors)) {
      const field = FIELD_MAP[key];
      if (field) fieldErrors[field] = message;
    }
    return { error: error.message, fieldErrors };
  }

  revalidatePath("/", "layout"); // la barre latérale affiche aussi le nom et le courriel
  return { saved: true };
}
