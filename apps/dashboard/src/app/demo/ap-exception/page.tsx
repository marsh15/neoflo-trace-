import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ApExceptionDemo } from "@/components/ap-exception-demo";
export default function DemoPage(){return <main className="mx-auto max-w-[1450px] px-6 py-7"><Link href="/sessions" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-slate-600"><ArrowLeft size={15}/>Back to sessions</Link><ApExceptionDemo/></main>}
