import { describe, expect, it } from "vitest";
import { findService, nextReply, languages } from "@/lib/jansathi";
import { indianStates, findState } from "@/lib/jansathi/states";
import { serviceOptions } from "@/lib/jansathi/workflows";
import { processMessage, renderPayload } from "@/lib/jansathi/engine";

describe("JanSathi guided demonstration", () => {
  it("supports English, Hindi and Telugu", () => {
    expect(languages.map((l) => l.id)).toEqual(["en", "hi", "te"]);
  });
  it("supports all 28 Indian states and 8 union territories (36 total)", () => {
    expect(indianStates).toHaveLength(36);
    expect(findState("Telangana")?.id).toBe("telangana");
    expect(findState("तेलंगाना")?.id).toBe("telangana");
    expect(findState("తెలంగాణ")?.id).toBe("telangana");
    expect(findState("Ladakh")?.id).toBe("ladakh");
    expect(findState("Puducherry")?.id).toBe("puducherry");
  });
  it("provides independent options for all four services", () => {
    expect(serviceOptions.pension).toHaveLength(6);
    expect(serviceOptions.kisan).toHaveLength(6);
    expect(serviceOptions.ration).toHaveLength(7);
    expect(serviceOptions.documents).toHaveLength(6);
  });
  it("completes Pension workflow with simulated data and official links", () => {
    const s1 = processMessage({ stage: "service" }, "Pension assistance");
    expect(s1.state.stage).toBe("state");
    const s2 = processMessage(s1.state, "Telangana");
    expect(s2.state.stage).toBe("need");
    const s3 = processMessage(s2.state, "Check pension payment info");
    expect(s3.state.stage).toBe("answered");
    expect(s3.simulated).toBe(true);
    const rendered = renderPayload(s3.payload, "en");
    expect(rendered.demo?.badge).toContain("DEMONSTRATION DATA");
    expect(rendered.text).toContain("Telangana");
    expect(rendered.links?.some((l) => l.url.includes("nsap.nic.in"))).toBe(true);
  });
  it("completes PM-Kisan workflow with pmkisan.gov.in links and follow-up context", () => {
    const s1 = processMessage({ stage: "service" }, "PM-Kisan scheme");
    const s2 = processMessage(s1.state, "Bihar");
    const s3 = processMessage(s2.state, "Check beneficiary status");
    expect(s3.state.stage).toBe("answered");
    const rendered = renderPayload(s3.payload, "hi");
    expect(rendered.demo?.rows.length).toBeGreaterThan(2);
    expect(rendered.links?.some((l) => l.url.includes("pmkisan.gov.in"))).toBe(true);
    // Follow-up keeps state and service context
    const s4 = processMessage(s3.state, "Payment-related problems");
    expect(s4.state.stateId).toBe("bihar");
    expect(s4.state.service).toBe("kisan");
    expect(renderPayload(s4.payload, "en").text).toContain("155261");
  });
  it("gives Telangana-specific MeeSeva/EPDS guidance for Ration Card and adapts for other states", () => {
    const ts = processMessage({ stage: "service" }, "Apply for a new ration card in Telangana");
    expect(ts.state.stage).toBe("answered");
    const tsReply = renderPayload(ts.payload, "en");
    expect(tsReply.text).toContain("MeeSeva");
    expect(tsReply.text).toContain("Food Security Card");
    expect(tsReply.links?.some((l) => l.url.includes("epds.telangana.gov.in"))).toBe(true);

    const mh = processMessage(ts.state, "Maharashtra");
    const mhReply = renderPayload(mh.payload, "en");
    expect(mhReply.text).toContain("Maharashtra");
    expect(mhReply.text).not.toContain("Praja Palana");
  });
  it("completes Government Documents workflow in Telugu with sample progress", () => {
    const s1 = processMessage({ stage: "service" }, "ప్రభుత్వ పత్రాలు");
    const s2 = processMessage(s1.state, "తెలంగాణ");
    const s3 = processMessage(s2.state, "ఆదాయ ధృవీకరణ పత్రం");
    expect(s3.state.stage).toBe("answered");
    const teReply = renderPayload(s3.payload, "te");
    expect(teReply.demo?.badge).toContain("ప్రదర్శన డేటా");
    expect(teReply.text).toContain("తెలంగాణ");
  });
  it("warns when a user enters Aadhaar-like or bank-like digit strings", () => {
    const res = processMessage({ stage: "state", service: "pension" }, "Telangana 1234 5678 9012");
    expect(res.payload.kind).toBe("privacy-warning");
    expect(renderPayload(res.payload, "en").text).toContain("never enter Aadhaar");
  });
  it.each(["pension", "kisan", "ration", "documents"] as const)(
    "guides %s through a follow-up before a simulated status",
    (service) => {
      const first = nextReply("service", service, "en");
      expect(first.stage).toBe("state");
      expect(first.service).toBe(service);
      const second = nextReply(first.stage, "Telangana", "en");
      expect(second.stage).toBe("need");
      const result = nextReply(second.stage, "Check status", "en");
      expect(result.simulated).toBe(true);
      expect(result.stage).toBe("complete");
    },
  );
  it.each([
    ["hi", "स्थिति देखें"],
    ["te", "స్థితి చూడండి"],
  ] as const)("marks %s status results as simulated", (language, status) => {
    expect(nextReply("need", status, language).simulated).toBe(true);
  });
  it("recognizes service requests in all three languages", () => {
    expect(findService("I want to check my pension status")).toBe("pension");
    expect(findService("पेंशन सहायता")).toBe("pension");
    expect(findService("పెన్షన్ సహాయం")).toBe("pension");
  });
  it("does not advance when the service or request is unclear", () => {
    expect(nextReply("service", "hello", "en").stage).toBe("service");
    expect(nextReply("need", "hello", "en").stage).toBe("need");
  });
});
