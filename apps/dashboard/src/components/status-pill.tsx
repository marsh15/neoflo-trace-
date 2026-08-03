import { AlertTriangle, CheckCircle2, CircleDot, LoaderCircle } from "lucide-react";
import type { SessionStatus } from "@neoflo/shared";

export function StatusPill({ status }: { status: SessionStatus }) {
  const Icon = status === "approved" ? CheckCircle2 : status === "failed" ? AlertTriangle : status === "processing" ? LoaderCircle : CircleDot;
  return <span className="status"><Icon size={13} aria-hidden/>{status.replace("_", " ")}</span>;
}
