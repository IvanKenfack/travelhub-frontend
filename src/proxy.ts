import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // À compléter : vérifier le cookie d'authentification et rediriger vers /login
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/trips/:path*"],
};
