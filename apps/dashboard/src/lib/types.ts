import type { InteractionEventV1, SessionStatus, WorkflowAnalysisV1 } from "@neoflo/shared";

export type TraceSession = {
  id: string;
  organizationId: string;
  ownerId: string;
  label: string;
  status: SessionStatus;
  allowedOrigins: string[];
  createdAt: string;
  updatedAt: string;
  consentedAt: string;
  events: InteractionEventV1[];
  analysis?: WorkflowAnalysisV1;
  reviewState: "unreviewed" | "approved";
  warnings: string[];
};
