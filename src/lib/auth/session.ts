import "server-only";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, REMEMBER_MAX_AGE } from "./constants";

export async function setSession(access: string, refresh: string, remember: boolean) {
  const store = await cookies();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    // Sans maxAge : cookie de session, supprimé à la fermeture du navigateur
    ...(remember ? { maxAge: REMEMBER_MAX_AGE } : {}),
  };
  store.set(ACCESS_COOKIE, access, options);
  store.set(REFRESH_COOKIE, refresh, options);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
}