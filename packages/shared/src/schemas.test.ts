import { describe, expect, it } from "vitest";
import { interactionEventSchema, isSensitiveElement, sanitizePageUrl, transitionSession } from ".";

describe("privacy contracts", () => {
  it("strips URL queries and fragments", () => {
    expect(sanitizePageUrl("https://erp.example/invoices/42?token=secret#account")).toEqual({ origin: "https://erp.example", path: "/invoices/42" });
  });

  it("forbids event values and unknown fields", () => {
    const event = { id: crypto.randomUUID(), sessionId: crypto.randomUUID(), sequence: 1, occurredAt: new Date().toISOString(), type: "form_change", page: { origin: "https://erp.example", path: "/" }, valueCaptured: false, value: "4111" };
    expect(interactionEventSchema.safeParse(event).success).toBe(false);
  });

  it("recognizes sensitive fields", () => {
    const input = document.createElement("input");
    input.autocomplete = "current-password";
    expect(isSensitiveElement(input)).toBe(true);
  });

  it("rejects invalid capture transitions", () => {
    expect(() => transitionSession("ready", "paused")).toThrow();
    expect(transitionSession("recording", "paused")).toBe("paused");
  });
});
