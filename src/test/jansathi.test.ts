import { describe, expect, it } from "vitest";
import { findService, nextReply, languages } from "@/lib/jansathi";
describe("JanSathi guided demonstration", () => {
  it("supports English, Hindi and Telugu", () => {
    expect(languages.map((l) => l.id)).toEqual(["en", "hi", "te"]);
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
