import { NextResponse } from "next/server";
import { ApiError } from "@/lib/api/errors";
import { apiFetch } from "@/lib/api/rest";


const INFOS = ["meteo", "pays"];

/** GET /api/destinations/7/meteo  --  /api/destinations/7/pays */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; info: string }> },
) {
  const { id, info } = await params;

  if (!/^\d+$/.test(id) || !INFOS.includes(info)) {
    return NextResponse.json({ message: "Ressource introuvable." }, { status: 404 });
  }

  try {
     
    const data = await apiFetch(`/destination/${id}/${info}/`);
    return NextResponse.json(data);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error; // laisse passer redirect() (session expirée)
    
    return NextResponse.json({ message: error.message }, { status: error.status || 502 });
  }
}