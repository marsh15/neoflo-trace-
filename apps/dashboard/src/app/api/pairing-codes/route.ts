import { NextResponse } from "next/server";
export async function POST() { const code = String(Math.floor(100000 + Math.random() * 900000)); return NextResponse.json({ code, expiresAt: new Date(Date.now() + 10 * 60_000).toISOString(), singleUse: true }); }
