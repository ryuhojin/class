import { expect, test } from "@playwright/test";

test("home page renders the project direction", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "GitHub로 쓰고, 스터디에서 같이 본다." }),
  ).toBeVisible();
  await expect(page.getByTestId("phase-overview")).toContainText(
    "스캐폴딩, 테스트 인프라, 초기 운영 문서",
  );
});
