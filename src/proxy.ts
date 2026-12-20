import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/lib/auth/constants";

const AUTH_PAGES = ["/connexion", "/inscription"];

// Lit l'expiration sans vérifier la signature : c'est le rôle de Django
function isFresh(token?: string): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
    return payload.exp * 1000 > Date.now() + 10_000;
  } catch {
    return false;
  }
}

type RefreshResult =
  | { status: "ok"; access: string }
  | { status: "invalid" } // Django refuse le jeton : session terminée
  | { status: "unavailable" }; // API en panne : on ne sait pas

async function refreshAccess(refresh: string): Promise<RefreshResult> {
  try {
    const res = await fetch(`${process.env.TRAVELHUB_API_URL}/api/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (res.status === 400 || res.status === 401) return { status: "invalid" };
    if (!res.ok) return { status: "unavailable" };
    const { access } = (await res.json()) as { access?: string };
    return access ? { status: "ok", access } : { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isAuthPage = AUTH_PAGES.includes(pathname);
  const refresh = request.cookies.get(REFRESH_COOKIE)?.value;
  const hadSession = request.cookies.has(ACCESS_COOKIE) || refresh !== undefined;

  // 1. Déterminer l'état de la session
  let loggedIn = isFresh(request.cookies.get(ACCESS_COOKIE)?.value);
  let unavailable = false;
  let newAccess: string | undefined;

  if (!loggedIn && refresh) {
    const result = await refreshAccess(refresh);
    if (result.status === "ok") {
      loggedIn = true;
      newAccess = result.access;
      request.cookies.set(ACCESS_COOKIE, newAccess); // visible par la page actuelle
    } else {
      unavailable = result.status === "unavailable";
    }
  }
  const loggedOut = !loggedIn && !unavailable;

  // 2. Choisir la réponse
  let response: NextResponse;
  if (loggedOut && !isAuthPage) {
    const url = new URL("/connexion", request.url);
    url.searchParams.set("suivant", pathname + search);
    if (hadSession) url.searchParams.set("expiree", "1");
    response = NextResponse.redirect(url);
  } else if (loggedIn && isAuthPage) {
    response = NextResponse.redirect(new URL("/tableau-de-bord", request.url));
  } else {
    response = NextResponse.next({ request });
  }

  // 3. Mettre à jour les cookies du navigateur
  if (newAccess) {
    // Sans maxAge : le cookie refresh, lui, persiste si « Rester connecté »
    response.cookies.set(ACCESS_COOKIE, newAccess, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  } else if (loggedOut) {
    response.cookies.delete(ACCESS_COOKIE);
    response.cookies.delete(REFRESH_COOKIE);
  }
  return response;
}

export const config = {
    matcher: [
    "/tableau-de-bord/:path*", "/voyages/:path*", "/destinations/:path*", "/activites/:path*", "/galerie/:path*",
    "/profil/:path*", "/connexion", "/inscription",
  ],
};
