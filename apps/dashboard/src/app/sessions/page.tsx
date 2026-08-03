import Link from "next/link";
import { ArrowRight, Clock3, FileSearch, Plus, Search } from "lucide-react";
import { listSessions } from "@/lib/store";
import { StatusPill } from "@/components/status-pill";

export const dynamic = "force-dynamic";
export default function SessionsPage() {
  const sessions = listSessions();
  return <main className="mx-auto max-w-[1260px] px-6 py-8">
    <div className="mb-7 flex items-end justify-between gap-4"><div><p className="eyebrow">Exception knowledge</p><h1 className="mt-1 text-2xl font-bold tracking-tight">Recorded sessions</h1><p className="mt-1 text-sm text-slate-600">Review consented traces and turn human resolutions into controlled procedures.</p></div><Link className="btn btn-primary" href="/demo/ap-exception"><Plus size={16}/>Record demo exception</Link></div>
    <div className="panel mb-4 flex items-center gap-2 px-3 py-2"><Search size={16} className="text-slate-500"/><input aria-label="Search sessions" className="w-full bg-transparent text-sm outline-none" placeholder="Search by workflow, invoice, or status"/></div>
    {sessions.length === 0 ? <section className="panel grid min-h-80 place-items-center p-10 text-center"><div><FileSearch className="mx-auto text-slate-400"/><h2 className="mt-3 font-semibold">No recorded exceptions yet</h2><p className="mt-1 text-sm text-slate-600">Start with the synthetic AP exception. Capture remains off until you consent and press Start.</p><Link className="btn btn-primary mt-5" href="/demo/ap-exception">Open demo</Link></div></section> :
    <section className="panel overflow-hidden"><table className="w-full text-left text-sm"><thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Workflow</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Evidence</th><th className="px-4 py-3">Updated</th><th className="px-4 py-3"><span className="sr-only">Open</span></th></tr></thead><tbody className="divide-y divide-slate-200">{sessions.map((session) => <tr key={session.id} className="hover:bg-slate-50"><td className="px-4 py-4"><div className="font-semibold">{session.label}</div><div className="mt-1 text-xs text-slate-500">ID {session.id.slice(0,8)}</div></td><td className="px-4 py-4"><StatusPill status={session.status}/></td><td className="px-4 py-4">{session.events.length} events</td><td className="px-4 py-4 text-slate-600"><span className="inline-flex items-center gap-1"><Clock3 size={14}/>{new Date(session.updatedAt).toLocaleString()}</span></td><td className="px-4 py-4 text-right"><Link aria-label={`Open ${session.label}`} href={`/sessions/${session.id}`} className="inline-flex text-blue-700"><ArrowRight size={18}/></Link></td></tr>)}</tbody></table></section>}
  </main>;
}
