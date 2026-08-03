import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { getSession } from "@/lib/store";
import { SessionReview } from "@/components/session-review";
import { StatusPill } from "@/components/status-pill";
export const dynamic = "force-dynamic";
export default async function SessionPage({ params }: { params: Promise<{id:string}> }) { const {id}=await params; const session=getSession(id); if(!session||session.status==="deleted") notFound(); return <main className="mx-auto max-w-[1500px] px-6 py-7"><Link href="/sessions" className="inline-flex items-center gap-1 text-sm font-medium text-slate-600"><ArrowLeft size={15}/>All sessions</Link><div className="mb-6 mt-4 flex flex-wrap items-end justify-between gap-4"><div><div className="flex items-center gap-2"><h1 className="text-2xl font-bold tracking-tight">{session.label}</h1><StatusPill status={session.status}/></div><p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500"><LockKeyhole size={13}/>Private evidence · synthetic data · {session.events.length} ordered events</p></div></div><SessionReview initial={session}/></main>; }
