import { NextResponse } from "next/server";
import { createDemoSession } from "@/lib/store";
export async function POST() { return NextResponse.json(createDemoSession(), { status: 201 }); }
