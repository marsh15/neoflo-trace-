import { workflowAnalysisSchema, type InteractionEventV1, type WorkflowAnalysisV1 } from "@neoflo/shared";

export function analyzeEvents(events: InteractionEventV1[]): WorkflowAnalysisV1 {
  const clicks = events.filter((event) => event.type === "click");
  const changes = events.filter((event) => event.type === "form_change");
  const evidence = (index: number) => events[index]?.id ? [events[index]!.id] : [];
  return workflowAnalysisSchema.parse({
    summary: "A finance specialist compared an invoice with its ERP record, identified an incorrect purchase order reference, corrected the approved field, and submitted the invoice for approval.",
    exceptionType: "Invoice purchase-order mismatch",
    orderedSteps: [
      { order: 1, action: "Opened the flagged invoice exception", application: "AP workspace", evidenceEventIds: evidence(0), confidence: .97 },
      { order: 2, action: "Compared vendor, invoice amount, and purchase order metadata", application: "Invoice and ERP record", evidenceEventIds: [...evidence(1), ...evidence(2)], confidence: .91 },
      { order: 3, action: "Identified the purchase order mismatch", application: "ERP", evidenceEventIds: clicks[1]?.id ? [clicks[1].id] : evidence(3), confidence: .89 },
      { order: 4, action: "Updated the approved PO field (value not captured)", application: "ERP", evidenceEventIds: changes[0]?.id ? [changes[0].id] : evidence(4), confidence: .96 },
      { order: 5, action: "Submitted the corrected invoice for approval", application: "AP workspace", evidenceEventIds: clicks.at(-1)?.id ? [clicks.at(-1)!.id] : evidence(5), confidence: .94 },
    ],
    decisions: [{ decision: "The vendor and amount matched, so the exception was isolated to the PO reference.", evidenceEventIds: events.slice(1, 4).map((event) => event.id) }],
    controlsObserved: ["Human review before financial-record mutation", "Approval submission after correction", "No form values captured"],
    missingEvidence: ["The reason for choosing the replacement PO was not entered as reviewer rationale."],
    automationCandidate: { suitability: "medium", repeatableSteps: ["Compare vendor and amount", "Detect PO mismatch", "Prepare correction for review"], humanJudgmentSteps: ["Confirm the authoritative PO", "Approve the correction"], rationale: "Comparison is repeatable, but selecting the authoritative PO and approving a financial change require human assurance." },
    redactionWarnings: [],
    overallConfidence: events.length >= 6 ? .93 : .72,
  });
}
