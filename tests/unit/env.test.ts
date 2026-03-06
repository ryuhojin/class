import { validateEnv } from "@/lib/env";

const validEnv = {
  NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
  SUPABASE_SERVICE_ROLE_KEY: "service-role-key",
  GITHUB_APP_ID: "123456",
  GITHUB_APP_PRIVATE_KEY: "private-key",
  GITHUB_WEBHOOK_SECRET: "webhook-secret",
} as const;

describe("validateEnv", () => {
  it("fails clearly when required variables are missing", () => {
    expect(() =>
      validateEnv({
        NEXT_PUBLIC_APP_URL: validEnv.NEXT_PUBLIC_APP_URL,
      }),
    ).toThrowError(/Missing required environment variables:/);
  });

  it("returns normalized values when the environment is complete", () => {
    expect(validateEnv(validEnv)).toEqual(validEnv);
  });
});
