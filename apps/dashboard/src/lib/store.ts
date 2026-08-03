import { interactionEventSchema, transitionSession, workflowAnalysisSchema, type InteractionEventV1, type WorkflowAnalysisV1 } from "@neoflo/shared";
import { analyzeEvents } from "./analysis";
import type { TraceSession } from "./types";

const DEMO_ORG = "demo-organization";
const DEMO_USER = "demo-specialist";
const sessions = new Map<string, TraceSession>();
const idempotency = new Map<string, unknown>();
const artifactGrants = new Map<string,{artifactId:string;sessionId:string;expiresAt:number;uploaded:boolean}>();

function now() { return new Date().toISOString(); }
function seedEvents(sessionId: string): InteractionEventV1[] {
  const items: Array<[InteractionEventV1["type"], string, string?]> = [
    ["navigation", "Opened exception INV-1048"], ["click", "View invoice record"], ["tab_focus", "ERP record"],
    ["click", "Compare purchase order"], ["form_change", "Purchase order field changed"], ["click", "Submit for approval"],
  ];
  return items.map(([type, accessibleName], sequence) => interactionEventSchema.parse({ id: crypto.randomUUID(), sessionId, sequence, occurredAt: new Date(Date.now() + sequence * 1000).toISOString(), type, page: { origin: "http://localhost:3000", path: "/demo/ap-exception", title: "Synthetic AP Exception" }, target: { role: type === "click" ? "button" : "region", accessibleName, selectorHash: `demo-${sequence}` }, valueCaptured: false }));
}

function ensureSeed() {
  if (sessions.size) return;
  const id = "7d33d762-a06c-4b91-89a9-601ade5cb70a";
  const events = seedEvents(id);
  sessions.set(id, { id, organizationId: DEMO_ORG, ownerId: DEMO_USER, label: "Incorrect PO · INV-1048", status: "review", allowedOrigins: ["http://localhost:3000"], createdAt: now(), updatedAt: now(), consentedAt: now(), events, analysis: analyzeEvents(events), reviewState: "unreviewed", warnings: [] });
}

export function listSessions() { ensureSeed(); return [...sessions.values()].filter((s) => s.status !== "deleted"); }
export function getSession(id: string) { ensureSeed(); return sessions.get(id); }
export function createSession(input: { label: string; allowedOrigins: string[] }, key: string) {
  const cached = idempotency.get(key) as TraceSession | undefined; if (cached) return cached;
  const id = crypto.randomUUID(); const createdAt = now();
  const session: TraceSession = { id, organizationId: DEMO_ORG, ownerId: DEMO_USER, label: input.label, status: "ready", allowedOrigins: input.allowedOrigins, createdAt, updatedAt: createdAt, consentedAt: createdAt, events: [], reviewState: "unreviewed", warnings: [] };
  sessions.set(id, session); idempotency.set(key, session); return session;
}
export function setStatus(id: string, status: TraceSession["status"], key: string) {
  const cached = idempotency.get(key) as TraceSession | undefined; if (cached) return cached;
  const session = getSession(id); if (!session) return;
  session.status = transitionSession(session.status, status); session.updatedAt = now(); idempotency.set(key, session); return session;
}
export function addEvents(id: string, input: unknown[], key: string) {
  const cached = idempotency.get(key) as TraceSession | undefined; if (cached) return cached;
  const session = getSession(id); if (!session) return;
  const incoming = input.map((event) => interactionEventSchema.parse(event));
  for (const event of incoming) {
    if (event.sessionId !== id || !session.allowedOrigins.includes(event.page.origin)) throw new Error("Event violates active session policy");
    if (!session.events.some((old) => old.id === event.id || old.sequence === event.sequence)) session.events.push(event);
  }
  session.events.sort((a,b) => a.sequence - b.sequence); session.updatedAt = now(); idempotency.set(key, session); return session;
}
export function analyzeSession(id: string, key: string) { const cached = idempotency.get(key) as TraceSession | undefined; if (cached) return cached; const session = getSession(id); if (!session) return; if (["processing", "failed", "review"].includes(session.status)) session.status = session.status === "review" ? "review" : transitionSession(session.status, "review"); session.analysis = analyzeEvents(session.events); session.updatedAt = now(); idempotency.set(key, session); return session; }
export function updateAnalysis(id: string, analysis: WorkflowAnalysisV1, approved: boolean) { const session = getSession(id); if (!session) return; session.analysis = workflowAnalysisSchema.parse(analysis); if (approved && session.status === "review") session.status = transitionSession("review", "approved"); session.reviewState = approved ? "approved" : "unreviewed"; session.updatedAt = now(); return session; }
export function deleteSession(id: string) { const session = getSession(id); if (!session) return false; session.status = "deleted"; session.events = []; delete session.analysis; session.updatedAt = now(); return true; }
export function createDemoSession() { const session = createSession({ label: "Incorrect PO · INV-1048", allowedOrigins: ["http://localhost:3000"] }, crypto.randomUUID()); session.status = "processing"; session.events = seedEvents(session.id); return analyzeSession(session.id, crypto.randomUUID()); }
export function presignArtifact(sessionId:string){if(!getSession(sessionId))return;const artifactId=crypto.randomUUID();const token=crypto.randomUUID();const expiresAt=Date.now()+5*60_000;artifactGrants.set(token,{artifactId,sessionId,expiresAt,uploaded:false});return{artifactId,token,expiresAt:new Date(expiresAt).toISOString()}}
export function acceptArtifact(artifactId:string,token:string,contentType:string,size:number){const grant=artifactGrants.get(token);if(!grant||grant.artifactId!==artifactId||grant.uploaded||grant.expiresAt<Date.now()||contentType!=="image/webp"||size>5_242_880)return false;grant.uploaded=true;return true}
