const supabaseAuthKeys = [
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
] as const;

const supabaseServiceKeys = ["SUPABASE_SERVICE_ROLE_KEY"] as const;

const githubAppKeys = [
  "GITHUB_APP_ID",
  "GITHUB_APP_PRIVATE_KEY",
  "GITHUB_WEBHOOK_SECRET",
] as const;

type SupabaseAuthKey = (typeof supabaseAuthKeys)[number];
type SupabaseServiceKey = (typeof supabaseServiceKeys)[number];
type GitHubAppKey = (typeof githubAppKeys)[number];

export type SupabaseAuthEnv = Record<SupabaseAuthKey, string>;
export type SupabaseServiceEnv = Record<SupabaseServiceKey, string>;
export type GitHubAppEnv = Record<GitHubAppKey, string>;

function isFilled(value: string | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function assertValidUrl(value: string, label: string) {
  try {
    new URL(value);
  } catch {
    throw new Error(`${label} must be a valid URL`);
  }
}

function findMissingKeys<K extends string>(
  keys: readonly K[],
  input: Partial<Record<K, string | undefined>>,
) {
  return keys.filter((key) => !isFilled(input[key]));
}

export function readSupabaseAuthEnv(
  input: NodeJS.ProcessEnv | Partial<Record<SupabaseAuthKey, string | undefined>>,
) {
  return {
    NEXT_PUBLIC_APP_URL: input.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SUPABASE_URL: input.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: input.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  };
}

export function hasSupabaseAuthEnv(
  input: Partial<Record<SupabaseAuthKey, string | undefined>>,
): input is SupabaseAuthEnv {
  return findMissingKeys(supabaseAuthKeys, input).length === 0;
}

export function validateSupabaseAuthEnv(
  input: Partial<Record<SupabaseAuthKey, string | undefined>>,
): SupabaseAuthEnv {
  const missing = findMissingKeys(supabaseAuthKeys, input);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }

  const env = {
    NEXT_PUBLIC_APP_URL: input.NEXT_PUBLIC_APP_URL as string,
    NEXT_PUBLIC_SUPABASE_URL: input.NEXT_PUBLIC_SUPABASE_URL as string,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: input.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
  };

  assertValidUrl(env.NEXT_PUBLIC_APP_URL, "NEXT_PUBLIC_APP_URL");
  assertValidUrl(env.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL");

  return env;
}

export function validateSupabaseServiceEnv(
  input: Partial<Record<SupabaseServiceKey, string | undefined>>,
): SupabaseServiceEnv {
  const missing = findMissingKeys(supabaseServiceKeys, input);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }

  return {
    SUPABASE_SERVICE_ROLE_KEY: input.SUPABASE_SERVICE_ROLE_KEY as string,
  };
}

export function validateGitHubAppEnv(
  input: Partial<Record<GitHubAppKey, string | undefined>>,
): GitHubAppEnv {
  const missing = findMissingKeys(githubAppKeys, input);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }

  return {
    GITHUB_APP_ID: input.GITHUB_APP_ID as string,
    GITHUB_APP_PRIVATE_KEY: input.GITHUB_APP_PRIVATE_KEY as string,
    GITHUB_WEBHOOK_SECRET: input.GITHUB_WEBHOOK_SECRET as string,
  };
}
