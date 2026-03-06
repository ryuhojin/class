import { NextResponse } from "next/server";
import { normalizeNextPath } from "@/lib/auth/redirect";
import { hasSupabaseAuthEnv, readSupabaseAuthEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = normalizeNextPath(url.searchParams.get("next") ?? "/dashboard");
  const supabaseEnv = readSupabaseAuthEnv(process.env);

  if (!hasSupabaseAuthEnv(supabaseEnv)) {
    return NextResponse.redirect(new URL("/login", url.origin));
  }

  if (code) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
