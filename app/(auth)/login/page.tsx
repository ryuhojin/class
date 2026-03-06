import { LoginPanel } from "@/components/auth/login-panel";
import { normalizeNextPath } from "@/lib/auth/redirect";
import { hasSupabaseAuthEnv, readSupabaseAuthEnv } from "@/lib/env";

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const nextPath = normalizeNextPath(next);
  const isSupabaseConfigured = hasSupabaseAuthEnv(readSupabaseAuthEnv(process.env));

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <LoginPanel
        isSupabaseConfigured={isSupabaseConfigured}
        nextPath={nextPath}
      />
    </main>
  );
}
