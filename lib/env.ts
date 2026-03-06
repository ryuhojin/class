const requiredEnvKeys = [
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "GITHUB_APP_ID",
  "GITHUB_APP_PRIVATE_KEY",
  "GITHUB_WEBHOOK_SECRET",
] as const;

export type RequiredEnvKey = (typeof requiredEnvKeys)[number];

export type ValidatedEnv = Record<RequiredEnvKey, string>;

export function validateEnv(
  input: Partial<Record<RequiredEnvKey, string | undefined>>,
): ValidatedEnv {
  const missing = requiredEnvKeys.filter((key) => !input[key]?.trim());

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }

  const appUrl = input.NEXT_PUBLIC_APP_URL as string;

  try {
    new URL(appUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_APP_URL must be a valid URL");
  }

  return {
    NEXT_PUBLIC_APP_URL: appUrl,
    NEXT_PUBLIC_SUPABASE_URL: input.NEXT_PUBLIC_SUPABASE_URL as string,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: input.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    SUPABASE_SERVICE_ROLE_KEY: input.SUPABASE_SERVICE_ROLE_KEY as string,
    GITHUB_APP_ID: input.GITHUB_APP_ID as string,
    GITHUB_APP_PRIVATE_KEY: input.GITHUB_APP_PRIVATE_KEY as string,
    GITHUB_WEBHOOK_SECRET: input.GITHUB_WEBHOOK_SECRET as string,
  };
}
