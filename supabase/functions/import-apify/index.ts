// Admin-only importer for the Apify "OnlyFans Discovery Scraper"
// (actor sentry~onlyfans-discovery-scraper).
//
// Two modes:
//   { datasetId }  - ingest an already-finished run. Free, idempotent, and the
//                    right choice when a run was started from the Apify console.
//   { run: {...} } - start a run and ingest its items in one call. THIS SPENDS
//                    MONEY (roughly $1 per 100 profiles), which is why the
//                    endpoint is admin-gated rather than public like
//                    track-event: an open endpoint here is an open wallet.
//
// Nothing written here is public. Rows land in `import_candidates` for manual
// review; only an explicit approval in the admin creates a `creators` row.
// Every site claims in its hero and llms.txt that profiles are reviewed
// manually before publication, and this pipeline has to keep that true.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { getServiceClient, json, str, logError } from "../_shared/tracking.ts";
import { parseCount } from "../_shared/counts.ts";

const ACTOR = "sentry~onlyfans-discovery-scraper";
const APIFY = "https://api.apify.com/v2";

// The actor allows up to 5000, but this runs inside an edge function with a
// wall-clock limit and the caller is waiting on the response. A 100-result run
// took ~17s; this cap keeps the synchronous path comfortably inside budget.
// Larger harvests: start them in the Apify console, then ingest by datasetId.
const MAX_SYNC_RESULTS = 500;

// Quality floor for anything that gets staged.
//
// A profile with under ten subscribers is new, dormant, or not really a creator
// account - none of which belong in a directory whose whole value is that its
// rosters are worth browsing. Overridable per country on `import_sources`;
// NULL there turns the check off.
//
// This is ALSO an actor input (its Filters panel has Min/Max Subscribers and
// Max Likes), so it is sent with the run and the scraper stops returning the
// rejects - Apify bills per returned result. The local check below is the
// backstop, for the datasetId path and for an actor build that ignores it.
const DEFAULT_MIN_SUBSCRIBERS = 10;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

type Row = Record<string, unknown>;

/**
 * First non-empty value among several candidate keys. The actor's output
 * schema is not published (only its INPUT schema is), and scrapers rename
 * fields between builds, so every mapping is a fallback chain rather than a
 * single key - and the untouched record is stored in `raw` regardless, so a
 * wrong guess is fixed by re-mapping instead of paying for another run.
 */
function pick(r: Row, ...keys: string[]): string | null {
  for (const k of keys) {
    const v = r[k];
    if (typeof v === "string" && v.trim()) return v.trim();
    if (typeof v === "number" && Number.isFinite(v)) return String(v);
  }
  return null;
}

function num(r: Row, ...keys: string[]): number | null {
  for (const k of keys) {
    const v = r[k];
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "string") {
      const n = Number(v.replace(/[^0-9.]/g, ""));
      if (Number.isFinite(n) && v.trim() !== "") return n;
    }
  }
  return null;
}

const stripAt = (s: string | null) => (s ? s.replace(/^@+/, "").trim() : null);

/** Last path segment of a social URL, when only the URL is present. */
function handleFromUrl(u: string | null): string | null {
  if (!u) return null;
  try {
    const p = new URL(u).pathname.split("/").filter(Boolean);
    return p.length ? p[p.length - 1] : null;
  } catch {
    return null;
  }
}

function normalize(
  r: Row,
  runId: string | null,
  datasetId: string | null,
  targetSiteId: string | null,
) {
  const handle =
    stripAt(pick(r, "username", "handle", "userName", "screenName")) ??
    handleFromUrl(pick(r, "url", "profileUrl", "onlyfansUrl", "link"));
  const profileUrl = pick(r, "url", "profileUrl", "onlyfansUrl", "link");
  // Without one of these the row cannot be deduped or linked out, so it is
  // dropped rather than staged as an unusable candidate.
  const externalKey = handle ?? profileUrl;
  if (!externalKey) return null;

  const instagram =
    stripAt(pick(r, "instagram", "instagramUsername")) ??
    handleFromUrl(pick(r, "instagramUrl"));
  const tiktok =
    stripAt(pick(r, "tiktok", "tiktokUsername")) ??
    handleFromUrl(pick(r, "tiktokUrl"));
  const twitter =
    stripAt(pick(r, "twitter", "x", "twitterUsername")) ??
    handleFromUrl(pick(r, "twitterUrl", "xUrl"));
  const fansly =
    stripAt(pick(r, "fansly", "fanslyUsername")) ??
    handleFromUrl(pick(r, "fanslyUrl"));

  return {
    source: "apify",
    source_run_id: runId,
    source_dataset_id: datasetId,
    external_key: externalKey.toLowerCase(),
    handle,
    name: pick(r, "displayName", "fullName", "name", "title"),
    profile_url: profileUrl,
    avatar_url: pick(
      r,
      "avatar",
      "avatarUrl",
      "image",
      "profileImage",
      "photo",
    ),
    // bioSnippet is the truncated variant; prefer the full bio when present.
    bio: pick(r, "bio", "about", "description", "bioSnippet"),
    // The actor exposes no location field or geo filter - targeting is done
    // through search keywords. Kept as a fallback in case a build adds one.
    location_raw: pick(r, "location", "country", "city", "region", "place"),
    instagram,
    tiktok,
    twitter,
    fansly,
    subscribers_raw: pick(
      r,
      "subscribers",
      "subscribersCount",
      "fans",
      "fansCount",
    ),
    likes_raw: pick(r, "likes", "likesCount", "favorites"),
    // Parsed once, on the way in. The raw strings are whatever the scraper
    // formatted ("0" here, "1.2K" from anything human-facing), and a threshold
    // that re-parses them at every read is a threshold that will eventually
    // parse them two different ways.
    likes_count: parseCount(
      r.likes ??
        r.likesCount ??
        r.favorites ??
        pick(r, "likes", "likesCount", "favorites"),
    ),
    subscribers_count: parseCount(
      r.subscribers ??
        r.subscribersCount ??
        r.fans ??
        r.fansCount ??
        pick(r, "subscribers", "subscribersCount", "fans", "fansCount"),
    ),
    price: num(r, "price", "subscriptionPrice", "monthlyPrice"),
    // Which country the keywords were aimed at. A SUGGESTION that pre-fills
    // the reviewer's dropdown - the scraper has no geo signal, so this is the
    // operator's intent, not evidence about the creator.
    target_site_id: targetSiteId,
    raw: r,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS")
    return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")
    return json({ ok: false, error: "method_not_allowed" }, 405, cors);

  // Admin gate. assert_admin() raises 42501 for anyone without the role, and
  // resolves auth.uid() from the caller's JWT - so the client must be built
  // with the caller's token, NOT the service role.
  const authHeader = req.headers.get("Authorization") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey)
    return json({ ok: false, error: "server_misconfigured" }, 500, cors);

  // The scheduler calls this with the service-role key, which has no
  // auth.uid() and so cannot satisfy assert_admin(). Reading the role claim is
  // safe: verify_jwt is on, so the platform validated this token's signature
  // before the function ran - only the signature could be forged, and it
  // wasn't. Anything that is not service_role still goes through the RPC.
  let callerRole = "";
  try {
    const payload = authHeader.replace(/^Bearer\s+/i, "").split(".")[1];
    callerRole = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    ).role;
  } catch {
    callerRole = "";
  }
  if (callerRole !== "service_role") {
    const asCaller = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error: adminErr } = await asCaller.rpc("assert_admin");
    if (adminErr)
      return json({ ok: false, error: "admin_required" }, 403, cors);
  }

  // Both spellings accepted on purpose. The secret is set by hand in the
  // Supabase dashboard, where a near-miss name is invisible until a request
  // fails with a misleading "token missing" - the function is deployed and the
  // secret exists, they just never met.
  const token = Deno.env.get("APIFY_TOKEN") ?? Deno.env.get("APIFY_API");
  if (!token)
    return json(
      {
        ok: false,
        error: "apify_token_missing",
        hint: "Set APIFY_TOKEN (or APIFY_API) in Supabase -> Edge Functions -> Secrets.",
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

  let items: Row[] = [];
  let runId: string | null = null;
  const datasetId = str(body.datasetId, 60);
  let targetSiteId = str(body.siteId, 12);

  // Quality floor. Read here, before the `sourceId` branch replaces `body`
  // wholesale - a saved source overrides these below.
  const asFloor = (v: unknown, fallback: number) => {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
  };
  let minSubscribers = asFloor(body.minSubscribers, DEFAULT_MIN_SUBSCRIBERS);

  const db = getServiceClient();
  if (!db) return json({ ok: false, error: "no_service_client" }, 500, cors);

  // { sourceId } - a saved per-country configuration, which is how the
  // scheduler invokes this. Expanded into the same `run` shape a manual call
  // would send, so there is exactly one code path doing the actual work.
  const sourceId = str(body.sourceId, 40);
  let source: Record<string, unknown> | null = null;
  if (sourceId) {
    const { data, error } = await db
      .from("import_sources")
      .select("*")
      .eq("id", sourceId)
      .maybeSingle();
    if (error || !data)
      return json({ ok: false, error: "source_not_found" }, 404, cors);
    source = data as Record<string, unknown>;
    targetSiteId = String(source.site_id);
    minSubscribers = asFloor(source.min_subscribers, DEFAULT_MIN_SUBSCRIBERS);
    body = {
      run: {
        searchMode: source.search_mode,
        keywords: source.keywords,
        maxResults: source.max_results,
        requireInstagram: source.require_instagram,
        freeOnly: source.free_only,
        minSubscribers: source.min_subscribers,
        maxSubscribers: source.max_subscribers,
        maxLikes: source.max_likes,
        sortBy: source.sort_by,
        sortOrder: source.sort_order,
      },
    };
  }

  try {
    if (datasetId) {
      // Ingest an existing run's dataset. Free - no actor invocation.
      const res = await fetch(
        `${APIFY}/datasets/${encodeURIComponent(datasetId)}/items?token=${encodeURIComponent(token)}&clean=true&format=json`,
      );
      if (!res.ok)
        return json(
          { ok: false, error: "apify_dataset_failed", status: res.status },
          502,
          cors,
        );
      items = (await res.json()) as Row[];
    } else {
      const run = (body.run ?? {}) as Record<string, unknown>;
      const input: Record<string, unknown> = {
        searchMode: str(run.searchMode, 10) ?? "query",
        maxResults: Math.min(
          Math.max(Number(run.maxResults) || 100, 1),
          MAX_SYNC_RESULTS,
        ),
        sortBy: str(run.sortBy, 20) ?? "likes",
        sortOrder: str(run.sortOrder, 12) ?? "descending",
        requireInstagram: run.requireInstagram === true,
        freeOnly: run.freeOnly === true,
      };
      if (Array.isArray(run.keywords) && run.keywords.length)
        input.keywords = (run.keywords as unknown[])
          .map((k) => String(k).trim())
          .filter(Boolean)
          .slice(0, 25);
      for (const k of ["minSubscribers", "maxSubscribers", "maxLikes"]) {
        const v = Number((run as Record<string, unknown>)[k]);
        if (Number.isFinite(v) && v >= 0) input[k] = Math.floor(v);
      }
      if (input.searchMode === "query" && !input.keywords)
        return json({ ok: false, error: "keywords_required" }, 400, cors);

      const res = await fetch(
        `${APIFY}/acts/${ACTOR}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(input),
        },
      );
      if (!res.ok) {
        const detail = await res.text();
        logError("import-apify", "apify_run_failed", {
          status: res.status,
          detail: detail.slice(0, 300),
        });
        return json(
          { ok: false, error: "apify_run_failed", status: res.status },
          502,
          cors,
        );
      }
      items = (await res.json()) as Row[];
      runId = res.headers.get("x-apify-run-id");
    }
  } catch (e) {
    logError("import-apify", "fetch_threw", { message: (e as Error)?.message });
    return json({ ok: false, error: "apify_unreachable" }, 502, cors);
  }

  const rows = items
    .map((r) => normalize(r, runId, datasetId, targetSiteId))
    .filter((r): r is NonNullable<typeof r> => r !== null);

  // De-dupe within the batch: the unique index is on (source, external_key),
  // and Postgres rejects an ON CONFLICT batch that contains the same key twice.
  const seen = new Set<string>();
  const unique = rows.filter((r) =>
    seen.has(r.external_key) ? false : (seen.add(r.external_key), true),
  );

  // Quality floor, applied BEFORE staging so the queue never fills with rows a
  // reviewer would only reject. A NULL count fails the check: the scraper
  // reporting nothing is not evidence of an audience.
  //
  // minSubscribers was already sent to the actor, so this is a backstop, not a
  // duplicate - it also covers the datasetId path (no run, no input) and an
  // actor build that quietly ignores the input.
  const qualified = unique.filter(
    (r) => (r.subscribers_count ?? 0) >= minSubscribers,
  );
  const belowFloor = unique.length - qualified.length;

  // ignoreDuplicates: a re-run of the same search must not resurrect a
  // candidate the operator already rejected, nor overwrite their edits.
  const { data, error } = await db
    .from("import_candidates")
    .upsert(qualified, {
      onConflict: "source,external_key",
      ignoreDuplicates: true,
    })
    .select("id");
  if (error) {
    logError("import-apify", "stage_failed", {
      code: error.code,
      message: error.message,
    });
    return json({ ok: false, error: "stage_failed" }, 500, cors);
  }

  const inserted = data?.length ?? 0;
  console.log(
    JSON.stringify({
      fn: "import-apify",
      fetched: items.length,
      usable: unique.length,
      below_floor: belowFloor,
      min_subscribers: minSubscribers,
      qualified: qualified.length,
      inserted,
      skipped_existing: qualified.length - inserted,
      runId,
      datasetId,
    }),
  );

  // Close the loop for the scheduler: last_run_at was stamped optimistically
  // at dispatch (net.http_post is async), so this is what turns "dispatched"
  // into a real outcome the admin can read.
  //
  // A run that fetched profiles and staged none is reported as such rather
  // than as a bare "0 new": "all 100 below the floor" is a threshold to tune,
  // "0 new" reads as a broken scraper, and the two need opposite responses.
  if (source)
    await db
      .from("import_sources")
      .update({
        last_status:
          inserted === 0 && belowFloor > 0
            ? `0 new - ${belowFloor}/${unique.length} under ${minSubscribers} subscribers`
            : `ok: ${inserted} new${belowFloor ? `, ${belowFloor} below floor` : ""}`,
        last_inserted: inserted,
      })
      .eq("id", source.id as string);

  return json(
    {
      ok: true,
      fetched: items.length,
      usable: unique.length,
      qualified: qualified.length,
      belowFloor,
      minSubscribers,
      inserted,
      skippedExisting: qualified.length - inserted,
      runId,
      datasetId,
    },
    200,
    cors,
  );
});
