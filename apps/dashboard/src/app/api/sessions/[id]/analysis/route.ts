import { NextResponse } from "next/server";
import { updateAnalysis } from "@/lib/store";
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) { try { const { id } = await params; const body = await request.json(); const session = updateAnalysis(id, body.analysis, Boolean(body.approved)); return session ? NextResponse.json(session) : NextResponse.json({ error: "Not found" }, { status: 404 }); } catch { return NextResponse.json({ error: "Analysis failed schema validation" }, { status: 400 }); } }
