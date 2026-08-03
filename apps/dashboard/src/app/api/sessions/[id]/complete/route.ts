import { NextResponse } from "next/server";
import { setStatus } from "@/lib/store";
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; const session = setStatus(id, "processing", request.headers.get("idempotency-key") ?? crypto.randomUUID()); return session ? NextResponse.json(session) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
