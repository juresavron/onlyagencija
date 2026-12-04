// Shared helpers for the Supabase client modules. Keep this dependency-light:
// it is imported by both the browser client and the SSR clients.

// Anon (publishable) connection literals — shared by the browser client
// (client.ts) and the SSR anon client (client-anon.server.ts).
export const SUPABASE_URL = "https://vywdpokjengptbubldns.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_LRaZIJIFBFqSA8tfu1HagQ_dU5Gs3DC";

/**
 * Validate that a Supabase URL + key pair is present, throwing the standard
 * "Missing Supabase environment variable(s)" error (and logging it) when not.
 * Returns the validated pair narrowed to `string` for the caller.
 */
export function assertSupabaseEnv(
  url: string | undefined,
  key: string | undefined,
  keyLabel = "SUPABASE_SERVICE_ROLE_KEY",
): { url: string; key: string } {
  const missing = [
    ...(!url ? ["SUPABASE_URL"] : []),
    ...(!key ? [keyLabel] : []),
  ];
  if (missing.length > 0) {
    const message = `Missing Supabase environment variable(s): ${missing.join(", ")}. Set them on the Worker (wrangler secret put).`;
    console.error(`[Supabase] ${message}`);
    throw new Error(message);
  }
  return { url: url as string, key: key as string };
}

/**
 * Wrap a factory in a lazily-instantiated singleton Proxy. The factory runs on
 * first property access, so the client is only created when actually used.
 */
export function lazyProxy<T extends object>(factory: () => T): T {
  let instance: T | undefined;
  return new Proxy({} as T, {
    get(_, prop, receiver) {
      if (!instance) instance = factory();
      return Reflect.get(instance, prop, receiver);
    },
  });
}
