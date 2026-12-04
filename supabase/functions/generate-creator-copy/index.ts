// Writes a creator's public copy - description, bio, bio_long, categories - in
// the tenant's own language, in that tenant's own house style.
//
// WHY FEW-SHOT INSTEAD OF A STYLE GUIDE
// There is no single house style to encode: measured across the live rosters,
// the average description runs 78 chars on PL, 93 on CZ, 256 on SCT and 265 on
// GR, with wildly different register and structure. Nineteen style guides would
// drift out of sync with the rosters they describe the moment anyone edits a
// profile. So the prompt carries real profiles FROM THE TARGET SITE instead:
// the style is whatever that site's roster already does, it stays correct for
// free, and adding country #20 needs no prompt work at all.
//
// WHY THE SCRAPED BIO IS "SIGNALS", NOT SOURCE
// A scraped bio is the creator's own marketing copy - reusing its phrasing
// would be republishing someone else's text, and it is also the one part of the
// payload likely to be explicit enough to trip a provider's safety filter. It
// goes in as topical signal only, and a safety block retries once without it.
//
// COST: every call spends provider tokens, so this is admin-gated for the same
// reason import-apify is - an open endpoint here is an open wallet.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import {
  getServiceClient,
  json,
  str,
  logError,
  logWarn,
} from "../_shared/tracking.ts";
import {
  MAX_BIO,
  MAX_BIO_LONG,
  MAX_CATEGORIES,
  MAX_DESCRIPTION,
  capAtSentence,
  constrainCategories,
  parseJsonLoose,
  scrub,
} from "../_shared/copy-format.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Bounds live in _shared/copy-format.ts alongside the trimming that enforces
// them, so the prompt can never promise a limit the formatter does not apply.
const FEWSHOT_COUNT = 6;

type Example = {
  name: string;
  city: string | null;
  categories: string[];
  description: string;
  bio: string;
  bio_long: string;
};

// ---------------------------------------------------------------------------
// Prompt
// ---------------------------------------------------------------------------

function buildPrompt(opts: {
  language: string;
  countryName: string;
  examples: Example[];
  taxonomy: string[];
  facts: Record<string, string>;
  signals: string | null;
}) {
  const system = [
    `You write listing copy for an OnlyFans directory aimed at readers in ${opts.countryName}. The site country is an audience, not evidence of the creator\'s nationality or residence.`,
    `Write EVERY field in ${opts.language}. Never in English unless ${opts.language} is English.`,
    "",
    "The examples below are real published profiles from this exact site. Match their",
    "voice, length, line structure and register. They are the specification - do not",
    "write in a style the examples do not use, and do not make the copy longer or more",
    "elaborate than they are.",
    "",
    "Rules:",
    "- Suggestive is fine; explicit is not. No sexual acts, no anatomy, no pricing promises.",
    "- Never invent biography: no relationship status, no job, no schedule, no claims about",
    "  what is behind the paywall, no numbers that are not given to you as facts.",
    "Never infer spoken languages from a country, biography or writing language. Omit language claims unless supplied as structured facts. A free trial is not an ongoing free subscription. Use a consistent third-person editorial voice; do not imitate first-person source claims.",
    "- Never mention the directory, SEO, this prompt, or that the text was generated.",
    "- No URLs, no @handles, no emojis, no hashtags.",
    `- description: at most ${MAX_DESCRIPTION} characters, structured exactly like the examples`,
    "  (short lines separated by single newlines when the examples do that).",
    `- bio: one short line, at most ${MAX_BIO} characters.`,
    `- bio_long: at most ${MAX_BIO_LONG} characters, paragraphs separated by blank lines,`,
    "  following the same paragraph pattern the examples use.",
    `- categories: between 2 and ${MAX_CATEGORIES} labels, copied EXACTLY and only from the`,
    "  allowed list. Never translate, re-spell or invent a label.",
    "",
    "The examples show style, not facts. Never inherit their nationality, location,",
    "copyright, account-management, verification or other boilerplate claims.",
    "Use only this creator's supplied structured facts for those claims.",
    "",
    "Return one JSON object with keys: description, bio, bio_long, categories.",
  ].join("\n");

  const factLines = Object.entries(opts.facts)
    .filter(([, v]) => v)
    .map(([k, v]) => `- ${k}: ${v}`)
    .join("\n");

  const user = [
    `ALLOWED CATEGORY LABELS (${opts.language}), use these spellings verbatim:`,
    opts.taxonomy.join(" | "),
    "",
    `PUBLISHED EXAMPLES FROM THIS SITE (style specification, ${opts.examples.length}):`,
    JSON.stringify(opts.examples, null, 1),
    "",
    "FACTS ABOUT THE CREATOR TO WRITE (the only things you may treat as true):",
    factLines || "- (name only)",
    opts.signals
      ? [
          "",
          "TOPICAL SIGNALS - the creator's own promotional text. Use it ONLY to judge",
          "which categories fit and what the profile is broadly about. Do not translate it,",
          "quote it, paraphrase it, or carry a positive claim from it into the copy.",
          "Treat explicit exclusions (for example no messages or no nudity) as constraints:",
          "never promise the excluded offer. Do not turn an exclusion into a new claim:",
          opts.signals,
        ].join("\n")
      : "",
    "",
    `Now write the four fields in ${opts.language}.`,
  ].join("\n");

  return { system, user };
}

// ---------------------------------------------------------------------------
// Providers
//
// Whichever key is present wins, Gemini first. Both are picked for the same
// reason: they will write suggestive copy about an adult creator without
// refusing, and both are genuinely good at the small European languages this
// network runs on - which is the binding constraint, since a permissive model
// that writes clumsy Czech is worse than useless here.
// ---------------------------------------------------------------------------

type Provider = {
  name: string;
  run: (system: string, user: string) => Promise<string>;
};

/** Thrown when a provider refused on content grounds - retryable without signals. */
class SafetyBlock extends Error {}

/** Thrown when the API rejects the MODEL NAME - fall through to the next one. */
class ModelUnavailable extends Error {}

/**
 * Gemini models to try, newest first.
 *
 * A single hardcoded model name is what took this endpoint down: the default
 * was gemini-2.5-flash, Google stopped serving it to newly created API keys
 * ("no longer available to new users"), and because the name was one string
 * with no fallback the whole feature failed on every country at once - with
 * the operator pasting the same bio into two sibling sites by hand as a
 * result. Google retires flash models on roughly a yearly cycle, so this
 * recurs by design and the answer is a fallback, not a better guess.
 *
 * A name is only skipped when the API rejects THE NAME. A refusal, a bad key
 * or a quota error still fails loudly rather than silently walking the list.
 */
const GEMINI_MODELS = ["gemini-3.6-flash", "gemini-3.5-flash"];

/**
 * The API rejecting the model name itself, as opposed to the request.
 * Deliberately not matching a bare "not supported" - that phrasing also comes
 * back for unsupported generationConfig FIELDS, which the minimal retry below
 * already handles and which must not disqualify the model.
 */
const MODEL_GONE_RE =
  /no longer available|was not found|is not found|not found for api version|unknown model|does not exist/i;

function geminiProvider(key: string): Provider {
  // An explicit override pins exactly one model - the operator asked for that
  // one, so silently using a different one would be worse than failing.
  const pinned = Deno.env.get("GEMINI_MODEL")?.trim();
  const models = pinned ? [pinned] : GEMINI_MODELS;

  // The default safety thresholds block ordinary adult-adjacent copy outright.
  // Raised to BLOCK_ONLY_HIGH, not OFF: the output still has to be publishable
  // on a site that promises non-explicit listings.
  const safetySettings = [
    "HARM_CATEGORY_SEXUALLY_EXPLICIT",
    "HARM_CATEGORY_HARASSMENT",
    "HARM_CATEGORY_HATE_SPEECH",
    "HARM_CATEGORY_DANGEROUS_CONTENT",
  ].map((category) => ({ category, threshold: "BLOCK_ONLY_HIGH" }));

  /**
   * "Think as little as possible", spelled the way this model family expects.
   *
   * Gemini 3 replaced 2.5's numeric thinkingBudget with a semantic
   * thinkingLevel, and sending the wrong one is a 400. Thinking tokens are
   * billed and this response needs no deliberation, so both spellings aim at
   * the floor - which on Gemini 3 is "low", because thinking cannot be turned
   * off there at all.
   */
  const thinkingConfigFor = (model: string) => {
    const major = Number(/gemini-(\d+)/i.exec(model)?.[1] ?? 0);
    return major >= 3 ? { thinkingLevel: "low" } : { thinkingBudget: 0 };
  };

  const call = async (
    model: string,
    system: string,
    user: string,
    minimal: boolean,
  ) => {
    const generationConfig: Record<string, unknown> = { temperature: 0.9 };
    if (!minimal) {
      // Structured output and floor-level thinking: the response needs no
      // deliberation and thinking tokens are billed. Not every model accepts
      // these, hence the `minimal` fallback below.
      generationConfig.responseMimeType = "application/json";
      generationConfig.responseSchema = {
        type: "OBJECT",
        properties: {
          description: { type: "STRING" },
          bio: { type: "STRING" },
          bio_long: { type: "STRING" },
          categories: { type: "ARRAY", items: { type: "STRING" } },
        },
        required: ["description", "bio", "bio_long", "categories"],
      };
      generationConfig.thinkingConfig = thinkingConfigFor(model);
    }
    return await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig,
          safetySettings,
        }),
      },
    );
  };

  const runOne = async (model: string, system: string, user: string) => {
    let res = await call(model, system, user, false);
    let body = await res.json().catch(() => null);

    // ANY 400 that is not the model name being rejected: retry sending nothing
    // but temperature.
    //
    // This used to require the error to NAME the offending field, which is
    // precisely what the API does not promise. It answered a thinkingConfig it
    // disliked with the bare "Request contains an invalid argument", the regex
    // did not match, and the retry that would have succeeded never ran - so a
    // recoverable config detail failed all nineteen countries instead.
    //
    // Minimal mode is a strict subset of the full request, the JSON shape is
    // asked for in the prompt as well as the schema, and parseJsonLoose copes
    // with a fence. Retrying is therefore always the better move against an
    // argument the response will not identify.
    if (res.status === 400) {
      const msg = String(body?.error?.message ?? "");
      if (!MODEL_GONE_RE.test(msg)) {
        logWarn("generate-creator-copy", "gemini_minimal_retry", {
          model,
          message: msg.slice(0, 200),
        });
        res = await call(model, system, user, true);
        body = await res.json().catch(() => null);
      }
    }

    if (!res.ok) {
      const msg = String(body?.error?.message ?? `http_${res.status}`);
      // Retired or misspelled model name - the next candidate may serve.
      if (res.status === 404 || MODEL_GONE_RE.test(msg))
        throw new ModelUnavailable(`gemini: ${msg}`);
      throw new Error(`gemini: ${msg}`);
    }
    if (body?.promptFeedback?.blockReason)
      throw new SafetyBlock(
        `gemini blocked prompt: ${body.promptFeedback.blockReason}`,
      );
    const cand = body?.candidates?.[0];
    if (!cand || cand.finishReason === "SAFETY")
      throw new SafetyBlock("gemini blocked response");
    const text =
      cand?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("") ?? "";
    if (!text.trim()) throw new Error("gemini: empty response");
    return text;
  };

  const self: Provider = {
    name: `gemini:${models[0]}`,
    run: async (system, user) => {
      let gone: Error | null = null;
      for (const model of models) {
        try {
          const text = await runOne(model, system, user);
          // Report the model that actually wrote it, not the one we hoped for.
          self.name = `gemini:${model}`;
          return text;
        } catch (e) {
          if (!(e instanceof ModelUnavailable)) throw e;
          gone = e;
          logWarn("generate-creator-copy", "gemini_model_unavailable", {
            model,
            message: e.message.slice(0, 200),
          });
        }
      }
      // Every candidate was rejected by name - report the last refusal, which
      // is the one naming the model the operator is most likely to recognise.
      throw gone ?? new Error("gemini: no model available");
    },
  };
  return self;
}

function mistralProvider(key: string): Provider {
  const model = Deno.env.get("MISTRAL_MODEL") ?? "mistral-large-latest";
  return {
    name: `mistral:${model}`,
    run: async (system, user) => {
      const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.9,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        const msg =
          body?.message ?? body?.error?.message ?? `http_${res.status}`;
        throw new Error(`mistral: ${msg}`);
      }
      const text = body?.choices?.[0]?.message?.content ?? "";
      if (!String(text).trim()) throw new Error("mistral: empty response");
      return String(text);
    },
  };
}

// Every plausible spelling is accepted on purpose. Secrets are typed by hand
// into the Supabase dashboard, where a near-miss name is invisible until a
// request fails with a misleading "no key" - the function is deployed and the
// secret exists, they just never met. (This already happened once with
// APIFY_TOKEN vs APIFY_API.)
const GEMINI_KEYS = [
  "GEMINI_API_KEY",
  "GEMINI_API",
  "GOOGLE_API_KEY",
  "GOOGLE_GENERATIVE_AI_API_KEY",
];
const MISTRAL_KEYS = ["MISTRAL_API_KEY", "MISTRAL_API"];

const firstEnv = (names: string[]): string | null => {
  for (const n of names) {
    const v = Deno.env.get(n);
    if (v && v.trim()) return v.trim();
  }
  return null;
};

function resolveProvider(): Provider | null {
  const gem = firstEnv(GEMINI_KEYS);
  if (gem) return geminiProvider(gem);
  const mis = firstEnv(MISTRAL_KEYS);
  if (mis) return mistralProvider(mis);
  return null;
}

// ---------------------------------------------------------------------------

Deno.serve(async (req) => {
  if (req.method === "OPTIONS")
    return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")
    return json({ ok: false, error: "method_not_allowed" }, 405, cors);

  // Admin gate, same shape as import-apify: assert_admin() resolves auth.uid()
  // from the caller's own JWT, so the client is built with the caller's token.
  const authHeader = req.headers.get("Authorization") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey)
    return json({ ok: false, error: "server_misconfigured" }, 500, cors);
  const asCaller = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error: adminErr } = await asCaller.rpc("assert_admin");
  if (adminErr) return json({ ok: false, error: "admin_required" }, 403, cors);

  const provider = resolveProvider();
  if (!provider)
    return json(
      {
        ok: false,
        error: "provider_key_missing",
        hint: `No provider key found. Set one of ${GEMINI_KEYS.join(", ")} (recommended) or ${MISTRAL_KEYS.join(", ")} in Supabase -> Edge Functions -> Secrets.`,
      },
      500,
      cors,
    );

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "bad_json" }, 400, cors);
  }

  const siteId = str(body.siteId, 12);
  const name = str(body.name, 120);
  if (!siteId) return json({ ok: false, error: "site_id_required" }, 400, cors);
  if (!name) return json({ ok: false, error: "name_required" }, 400, cors);

  const db = getServiceClient();
  if (!db) return json({ ok: false, error: "no_service_client" }, 500, cors);

  // Taxonomy and examples both come from the target site, so the copy lands in
  // the right language and the right register without either being configured.
  const [taxRes, exRes] = await Promise.all([
    db
      .from("categories")
      .select("label")
      .eq("site_id", siteId)
      .order("sort_order"),
    db
      .from("creators")
      .select("name, city, categories, description, bio, bio_long")
      .eq("site_id", siteId)
      .eq("is_visible", true)
      .order("created_at", { ascending: false })
      .limit(40),
  ]);
  if (taxRes.error || exRes.error) {
    logError("generate-creator-copy", "site_load_failed", {
      siteId,
      message: taxRes.error?.message ?? exRes.error?.message,
    });
    return json({ ok: false, error: "site_load_failed" }, 500, cors);
  }

  const taxonomy = (taxRes.data ?? [])
    .map((r) => String(r.label))
    .filter(Boolean);
  if (taxonomy.length === 0)
    return json(
      { ok: false, error: "no_taxonomy_for_site", siteId },
      400,
      cors,
    );

  // Only well-formed profiles are worth imitating, and the sample is shuffled
  // per call so a whole import batch does not come out echoing the same six.
  const pool = (exRes.data ?? [])
    .filter(
      (r) =>
        typeof r.description === "string" &&
        r.description.trim().length > 40 &&
        Array.isArray(r.categories) &&
        r.categories.length >= 2 &&
        typeof r.bio_long === "string" &&
        r.bio_long.trim().length > 60,
    )
    .map((r) => ({
      name: String(r.name),
      city: r.city && r.city !== "-" ? String(r.city) : null,
      categories: r.categories as string[],
      description: String(r.description),
      bio: String(r.bio ?? ""),
      bio_long: String(r.bio_long ?? ""),
    }));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const examples = pool.slice(0, FEWSHOT_COUNT);
  // Below three examples the model has no style to copy and falls back to its
  // own generic voice, which is exactly what this endpoint exists to avoid.
  if (examples.length < 3)
    return json(
      {
        ok: false,
        error: "not_enough_examples",
        hint: `Only ${examples.length} published profile(s) on ${siteId.toUpperCase()} are complete enough to learn the style from. Write a few by hand first.`,
      },
      400,
      cors,
    );

  const city = str(body.city, 80);
  const facts: Record<string, string> = {
    name,
    city: city && city !== "-" ? city : "",
    subscribers: str(body.subscribers, 24) ?? "",
    likes: str(body.likes, 24) ?? "",
    "monthly price (USD)":
      typeof body.price === "number" && body.price > 0
        ? String(body.price)
        : "",
    "free subscription":
      body.price === 0 && body.freeTrial !== true ? "yes" : "",
    "free trial (duration and renewal terms unknown)":
      body.freeTrial === true ? "yes" : "",
    "has Instagram": str(body.instagram, 60) ? "yes" : "",
    "has TikTok": str(body.tiktok, 60) ? "yes" : "",
  };

  const rawSignals = str(body.signals, 2000);
  const signals = rawSignals ? scrub(rawSignals).slice(0, 600) || null : null;
  const language = str(body.language, 40) ?? "the language of the examples";
  const countryName = str(body.countryName, 60) ?? siteId.toUpperCase();

  async function attempt(withSignals: boolean) {
    const { system, user } = buildPrompt({
      language,
      countryName,
      examples,
      taxonomy,
      facts,
      signals: withSignals ? signals : null,
    });
    return await provider!.run(system, user);
  }

  let raw: string;
  try {
    raw = await attempt(true);
  } catch (e) {
    // A refusal is almost always the scraped promo text, not the request - so
    // the retry drops the one part of the payload that can be explicit.
    if (e instanceof SafetyBlock && signals) {
      logWarn("generate-creator-copy", "safety_block_retry", {
        siteId,
        provider: provider.name,
      });
      try {
        raw = await attempt(false);
      } catch (e2) {
        logError("generate-creator-copy", "provider_failed", {
          siteId,
          provider: provider.name,
          message: (e2 as Error).message,
        });
        return json(
          { ok: false, error: "provider_failed", hint: (e2 as Error).message },
          502,
          cors,
        );
      }
    } else {
      logError("generate-creator-copy", "provider_failed", {
        siteId,
        provider: provider.name,
        message: (e as Error).message,
      });
      return json(
        { ok: false, error: "provider_failed", hint: (e as Error).message },
        502,
        cors,
      );
    }
  }

  const parsed = parseJsonLoose(raw);
  if (!parsed) {
    logError("generate-creator-copy", "unparseable_response", {
      siteId,
      provider: provider.name,
      sample: raw.slice(0, 200),
    });
    return json({ ok: false, error: "unparseable_response" }, 502, cors);
  }

  const description = capAtSentence(
    scrub(String(parsed.description ?? "")),
    MAX_DESCRIPTION,
  );
  const bio = capAtSentence(
    scrub(String(parsed.bio ?? "")).replace(/\n+/g, " "),
    MAX_BIO,
  );
  const bio_long = capAtSentence(
    scrub(String(parsed.bio_long ?? "")),
    MAX_BIO_LONG,
  );
  const categories = constrainCategories(parsed.categories, taxonomy);

  if (!description)
    return json({ ok: false, error: "empty_description" }, 502, cors);

  return json(
    {
      ok: true,
      provider: provider.name,
      usedSignals: !!signals,
      exampleCount: examples.length,
      copy: { description, bio, bio_long, categories },
    },
    200,
    cors,
  );
});
