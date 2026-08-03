import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ShieldCheck } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = { title: "NeoFlo Trace", description: "Consent-first visual exception learning" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between px-5">
        <Link href="/sessions" className="flex items-center gap-2 font-bold"><span className="grid h-7 w-7 place-items-center rounded-md bg-blue-600 text-white"><Activity size={16}/></span>NeoFlo Trace</Link>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><ShieldCheck size={15}/>Synthetic data environment</div>
      </div>
    </header>
    {children}
  </body></html>;
}
