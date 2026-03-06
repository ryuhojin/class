// @vitest-environment node

import { vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn(async () => null),
}));

import DashboardPage from "@/app/(app)/dashboard/page";

describe("DashboardPage", () => {
  it("redirects anonymous users to the login page", async () => {
    await expect(DashboardPage()).rejects.toMatchObject({
      message: "NEXT_REDIRECT",
      digest: expect.stringContaining("/login?next=%2Fdashboard"),
    });
  });
});
