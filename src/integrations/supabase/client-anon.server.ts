import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import {
  SUPABASE_URL as SUPABASE_URL_FALLBACK,
  SUPABASE_PUBLISHABLE_KEY as SUPABASE_PUBLISHABLE_KEY_FALLBACK,
  assertSupabaseEnv,
  lazyProxy,
} from "./_shared";

function create() {
  const { url, key } = assertSupabaseEnv(
    import.meta.env.VITE_SUPABASE_URL ??
      process.env.SUPABASE_URL ??
      process.env.VITE_SUPABASE_URL ??
      SUPABASE_URL_FALLBACK,
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
      process.env.SUPABASE_PUBLISHABLE_KEY ??
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
      process.env.SUPABASE_ANON_KEY ??
      process.env.VITE_SUPABASE_ANON_KEY ??
      SUPABASE_PUBLISHABLE_KEY_FALLBACK,
    "SUPABASE_PUBLISHABLE_KEY",
  );
  return createClient<Database>(url, key, {
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export const supabasePublic = lazyProxy(create);
