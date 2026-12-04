import { supabase } from "@/integrations/supabase/client";
import { TENANTS } from "@/tenants";

/**
 * Client side of the `generate-creator-copy` edge function.
 *
 * The function does the writing; this module's whole job is to hand it the two
 * things only the client knows — which tenant the profile is being written for,
 * and what language that tenant publishes in — and to keep the request shape in
 * one place so the import queue, the creator form and the managed wizard can
 * all call it the same way.
 */

export type GeneratedCopy = {
  description: string;
  bio: string;
  bio_long: string;
  categories: string[];
};

export type CopyFacts = {
  name: string;
  city?: string | null;
  subscribers?: string | null;
  likes?: string | null;
  price?: number | null;
  freeTrial?: boolean;
  instagram?: string | null;
  tiktok?: string | null;
  /**
   * The creator's own promo text (a scraped bio). Passed as topical signal so
   * the model can pick sensible categories — never as source to rewrite. The
   * function scrubs it, caps it, and retries without it if the provider
   * refuses on content grounds.
   */
  signals?: string | null;
};

/**
 * English name of the tenant's language ("Czech", "Greek"), from the locale
 * code. Derived rather than listed: a hardcoded map is one more thing to
 * remember when country #20 is added, and Intl already knows every code the
 * tenant configs use.
 */
export function languageNameFor(siteId: string): string {
  const lang = TENANTS[siteId]?.locale.lang;
  if (!lang) return "the language of the examples";
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(lang) ?? lang;
  } catch {
    return lang;
  }
}

export class CopyGenerationError extends Error {}

/** The envelope `generate-creator-copy` returns, on success and on failure. */
type CopyResponse = {
  ok: boolean;
  error?: string;
  hint?: string;
  copy?: GeneratedCopy;
};

/**
 * Read the function's own JSON body off a FAILED invoke.
 *
 * supabase-js throws `FunctionsHttpError` for any non-2xx and returns
 * `{ data: null }` without ever parsing the body. So on the exact responses
 * where this endpoint has something useful to say, `data` is null and the only
 * thing left is the error's generic message, "Edge Function returned a non-2xx
 * status code".
 *
 * That silently discarded every hint the function writes — no provider key and
 * where to set it, too few published profiles on this site to learn a style
 * from, the provider's own refusal text — which are the messages the operator
 * is supposed to act on. The unread Response is still hanging off the error,
 * so read it.
 */
async function failureBody(error: unknown): Promise<CopyResponse | null> {
  const res = (error as { context?: unknown } | null)?.context;
  if (!(res instanceof Response)) return null;
  try {
    return (await res.json()) as CopyResponse;
  } catch {
    // Gateway errors (relay timeouts, 546 worker crashes) return HTML, not the
    // function's envelope — the status is then all there is to report.
    return null;
  }
}

/**
 * Write copy for one person across many countries.
 *
 * Each site receives copy in its publishing language and editorial register.
 * This is a localisation workflow, not evidence of creator nationality or a
 * way to establish search value by making wording different. Operators must
 * check the generated facts and preserve the creator's stated restrictions.
 *
 * Bounded concurrency: nineteen sequential round-trips is a minute of staring
 * at a spinner, nineteen at once is a burst the provider may rate-limit.
 */
export async function generateForSites(
  siteIds: string[],
  factsFor: (siteId: string) => CopyFacts,
  onResult: (
    siteId: string,
    copy: GeneratedCopy | null,
    error?: string,
  ) => void,
  concurrency = 4,
): Promise<{
  written: number;
  failed: Array<{ siteId: string; error: string }>;
}> {
  const queue = [...siteIds];
  const failed: Array<{ siteId: string; error: string }> = [];
  let written = 0;

  async function worker() {
    for (;;) {
      const siteId = queue.shift();
      if (!siteId) return;
      try {
        const copy = await generateCreatorCopy(siteId, factsFor(siteId));
        written++;
        onResult(siteId, copy);
      } catch (e) {
        const error = (e as Error).message;
        failed.push({ siteId, error });
        // Report and keep going: one country's failure is not a reason to
        // leave the other eighteen unwritten, and the partial result is
        // still editable.
        onResult(siteId, null, error);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, siteIds.length) }, worker),
  );
  return { written, failed };
}

/**
 * Generate listing copy for one creator on one site. Throws with the
 * function's own hint text on failure — the caller surfaces it verbatim,
 * because the useful cases (no API key set, too few published profiles to
 * learn a style from) are all fixed by acting on that exact message.
 */
export async function generateCreatorCopy(
  siteId: string,
  facts: CopyFacts,
): Promise<GeneratedCopy> {
  const { data, error } = await supabase.functions.invoke(
    "generate-creator-copy",
    {
      body: {
        siteId,
        language: languageNameFor(siteId),
        countryName: TENANTS[siteId]?.seo.country ?? siteId.toUpperCase(),
        ...facts,
      },
    },
  );

  const r =
    (data as CopyResponse | null) ?? (error ? await failureBody(error) : null);

  if (!r) {
    // Nothing parseable came back — say which status it was, because "non-2xx"
    // on its own does not distinguish a crashed worker from a rejected login.
    const res = (error as { context?: unknown } | null)?.context;
    const status = res instanceof Response ? ` (HTTP ${res.status})` : "";
    throw new CopyGenerationError(
      `${error?.message || "Generation failed"}${status}`,
    );
  }
  if (!r.ok || !r.copy)
    throw new CopyGenerationError(r.hint ?? r.error ?? "Generation failed");
  return r.copy;
}
