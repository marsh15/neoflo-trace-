import { NextResponse } from "next/server";
import { deleteSession, getSession } from "@/lib/store";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; const session = getSession(id); return session ? NextResponse.json(session) : NextResponse.json({ error: "Session not found or expired" }, { status: 404 }); }
export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; return deleteSession(id) ? new NextResponse(null, { status: 204 }) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
