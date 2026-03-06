import { validateGitHubAppEnv, validateSupabaseAuthEnv } from "@/lib/env";

const validSupabaseEnv = {
  NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
} as const;

const validGitHubEnv = {
  GITHUB_APP_ID: "123456",
  GITHUB_APP_PRIVATE_KEY: "private-key",
  GITHUB_WEBHOOK_SECRET: "webhook-secret",
} as const;

describe("validateSupabaseAuthEnv", () => {
  it("fails clearly when required variables are missing", () => {
    expect(() =>
      validateSupabaseAuthEnv({
        NEXT_PUBLIC_APP_URL: validSupabaseEnv.NEXT_PUBLIC_APP_URL,
      }),
    ).toThrowError(/Missing required environment variables:/);
  });

  it("returns normalized values when the environment is complete", () => {
    expect(validateSupabaseAuthEnv(validSupabaseEnv)).toEqual(validSupabaseEnv);
  });
});

describe("validateGitHubAppEnv", () => {
  it("validates GitHub app secrets separately", () => {
    expect(validateGitHubAppEnv(validGitHubEnv)).toEqual(validGitHubEnv);
  });
});
