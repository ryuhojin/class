import { siteConfig } from "@/lib/site";

describe("siteConfig smoke test", () => {
  it("exposes the project identity", () => {
    expect(siteConfig.name).toBe("class");
    expect(siteConfig.nextSteps.length).toBeGreaterThan(0);
  });
});
