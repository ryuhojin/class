import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { hasSupabaseAuthEnv, readSupabaseAuthEnv } from "@/lib/env";
import { createLogger } from "@/lib/logger";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const logger = createLogger("auth-session");

export const getCurrentUser = cache(async (): Promise<User | null> => {
  const supabaseEnv = readSupabaseAuthEnv(process.env);

  if (!hasSupabaseAuthEnv(supabaseEnv)) {
    logger.warn("Supabase auth environment is not configured yet.");
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    logger.warn("Failed to read current user session.", {
      message: error.message,
    });
    return null;
  }

  return user;
});
