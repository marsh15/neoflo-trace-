import { z } from "zod";

export const eventTypeSchema = z.enum([
  "navigation", "tab_focus", "click", "scroll_milestone", "form_change", "snapshot",
]);

export const interactionEventSchema = z.object({
  id: z.string().uuid(),
  sessionId: z.string().uuid(),
  sequence: z.number().int().nonnegative(),
  occurredAt: z.string().datetime(),
  type: eventTypeSchema,
  page: z.object({
    origin: z.string().url(),
    path: z.string().startsWith("/"),
    title: z.string().max(180).optional(),
  }),
  target: z.object({
    role: z.string().max(80).optional(),
    accessibleName: z.string().max(160).optional(),
    selectorHash: z.string().max(128).optional(),
  }).optional(),
  artifactId: z.string().uuid().optional(),
  valueCaptured: z.literal(false),
}).strict();

export const workflowAnalysisSchema = z.object({
  summary: z.string().min(1),
  exceptionType: z.string().min(1),
  orderedSteps: z.array(z.object({
    order: z.number().int().positive(),
    action: z.string().min(1),
    application: z.string().min(1),
    evidenceEventIds: z.array(z.string().uuid()),
    confidence: z.number().min(0).max(1),
  })),
  decisions: z.array(z.object({
    decision: z.string().min(1),
    evidenceEventIds: z.array(z.string().uuid()),
  })),
  controlsObserved: z.array(z.string()),
  missingEvidence: z.array(z.string()),
  automationCandidate: z.object({
    suitability: z.enum(["low", "medium", "high"]),
    repeatableSteps: z.array(z.string()),
    humanJudgmentSteps: z.array(z.string()),
    rationale: z.string(),
  }),
  redactionWarnings: z.array(z.string()),
  overallConfidence: z.number().min(0).max(1),
}).strict();

export const sessionStatusSchema = z.enum(["ready", "recording", "paused", "processing", "review", "approved", "failed", "deleted"]);
export type InteractionEventV1 = z.infer<typeof interactionEventSchema>;
export type WorkflowAnalysisV1 = z.infer<typeof workflowAnalysisSchema>;
export type SessionStatus = z.infer<typeof sessionStatusSchema>;

export function sanitizePageUrl(input: string) {
  const url = new URL(input);
  return { origin: url.origin, path: url.pathname || "/" };
}

export function sanitizeAccessibleName(value: string | null | undefined) {
  return (value ?? "").replace(/\s+/g, " ").trim().slice(0, 160) || undefined;
}

export function isSensitiveElement(element: Element) {
  const node = element as HTMLInputElement;
  const haystack = [node.type, node.name, node.id, node.autocomplete, element.getAttribute("aria-label")]
    .filter(Boolean).join(" ").toLowerCase();
  return /password|passcode|secret|token|account|routing|card|cvv|iban|ssn|payment/.test(haystack);
}
