import { describe, expect, it } from "vitest";
import { hasUncertainMasking, redactionRects } from "./redaction";
describe("redaction planning", () => {
  it("selects sensitive fields without reading their value", () => {
    document.body.innerHTML = '<input type="password" value="seeded-secret"><div data-neoflo-sensitive>8492</div>';
    for (const element of document.body.children) element.getBoundingClientRect = () => ({ x: 10, y: 10, width: 100, height: 20, top: 10, left: 10, right: 110, bottom: 30, toJSON(){} });
    expect(redactionRects()).toHaveLength(2);
  });
  it("fails closed for an inaccessible iframe", () => {
    document.body.innerHTML = "<iframe></iframe>";
    Object.defineProperty(document.querySelector("iframe"), "contentDocument", { get(){ throw new DOMException("cross-origin"); } });
    expect(hasUncertainMasking()).toBe(true);
  });
});
