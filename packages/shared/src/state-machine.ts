import type { SessionStatus } from "./schemas";

const transitions: Record<SessionStatus, readonly SessionStatus[]> = {
  ready: ["recording", "deleted"],
  recording: ["paused", "processing", "deleted"],
  paused: ["recording", "processing", "deleted"],
  processing: ["review", "failed", "deleted"],
  review: ["approved", "processing", "deleted"],
  approved: ["deleted"],
  failed: ["processing", "deleted"],
  deleted: [],
};

export function transitionSession(from: SessionStatus, to: SessionStatus): SessionStatus {
  if (!transitions[from].includes(to)) throw new Error(`Invalid session transition: ${from} → ${to}`);
  return to;
}
