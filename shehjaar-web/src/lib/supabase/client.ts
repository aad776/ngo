"use client";

import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";
import type { Database } from "./database.types";

/**
 * Browser Supabase client (for Client Components / admin forms).
 * Returns null when Supabase isn't configured so callers can degrade gracefully.
 */
export function createClient() {
  if (!env.supabaseUrl || !env.supabaseAnonKey) return null;
  return createBrowserClient<Database>(env.supabaseUrl, env.supabaseAnonKey);
}
