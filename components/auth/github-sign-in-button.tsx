"use client";

import { useState } from "react";
import { hasSupabaseAuthEnv, readSupabaseAuthEnv } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type GitHubSignInButtonProps = {
  nextPath: string;
};

export function GitHubSignInButton({
  nextPath,
}: GitHubSignInButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const isConfigured = hasSupabaseAuthEnv(readSupabaseAuthEnv(process.env));

  async function handleSignIn() {
    if (!isConfigured) {
      return;
    }

    setIsLoading(true);

    const supabase = createSupabaseBrowserClient();
    const redirectTo = new URL("/auth/callback", window.location.origin);
    redirectTo.searchParams.set("next", nextPath);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: redirectTo.toString(),
      },
    });

    if (error) {
      console.error(error);
      setIsLoading(false);
    }
  }

  return (
    <button
      className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-[color:var(--muted)]"
      disabled={!isConfigured || isLoading}
      onClick={handleSignIn}
      type="button"
    >
      {isLoading ? "GitHub로 이동 중..." : "GitHub로 계속하기"}
    </button>
  );
}
