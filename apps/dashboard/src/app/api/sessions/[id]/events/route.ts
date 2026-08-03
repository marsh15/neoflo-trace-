import { NextResponse } from "next/server";
import { addEvents } from "@/lib/store";
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try { const { id } = await params; const body = await request.json(); const session = addEvents(id, body.events ?? [], request.headers.get("idempotency-key") ?? crypto.randomUUID()); return session ? NextResponse.json(session) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid batch" }, { status: 400 }); }
}
