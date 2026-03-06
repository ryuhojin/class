import { buildLoginPath, normalizeNextPath } from "@/lib/auth/redirect";

describe("buildLoginPath", () => {
  it("encodes the target path into the login redirect", () => {
    expect(buildLoginPath("/dashboard")).toBe("/login?next=%2Fdashboard");
  });
});

describe("normalizeNextPath", () => {
  it("falls back to the dashboard for invalid redirect targets", () => {
    expect(normalizeNextPath("https://evil.example.com")).toBe("/dashboard");
    expect(normalizeNextPath("//evil.example.com")).toBe("/dashboard");
    expect(normalizeNextPath(undefined)).toBe("/dashboard");
  });
});
