import { NextResponse } from "next/server";
import { createSession, listSessions } from "@/lib/store";

export async function GET() { return NextResponse.json({ sessions: listSessions() }); }
export async function POST(request: Request) {
  const body = await request.json();
  const key = request.headers.get("idempotency-key") ?? crypto.randomUUID();
  return NextResponse.json(createSession({ label: String(body.label ?? "Untitled trace"), allowedOrigins: Array.isArray(body.allowedOrigins) ? body.allowedOrigins : [] }, key), { status: 201 });
}
