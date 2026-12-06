import { resolveAgencyHost } from "../hosts";
import { INDEXABLE_AGENCY_MARKETS } from "../seo-release";
import { ONLYAGENCIJA_SUPABASE_ORIGIN } from "../applications.supabase.server";
import { analyticsInput } from "./contracts";

type AnalyticsConfiguration = { url: string; secretKey: string };
export type AgencyCollectorDependencies = {
  configuration?: AnalyticsConfiguration;
  fetch?: typeof globalThis.fetch;
};
const headers = {
  "cache-control": "no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
};
function empty(status: number) {
  return new Response(null, { status, headers });
}

async function configuration(override?: AnalyticsConfiguration) {
  let config = override;
  if (!config) {
    let bindings: {
      ONLYAGENCIJA_SUPABASE_URL?: string;
      ONLYAGENCIJA_SUPABASE_SECRET_KEY?: string;
    };
    if (import.meta.env.DEV) bindings = process.env;
    else {
      // @ts-expect-error Cloudflare supplies this native runtime module.
      const { env } = await import("cloudflare:workers");
      bindings = env;
    }
    config = {
      url: bindings.ONLYAGENCIJA_SUPABASE_URL ?? ONLYAGENCIJA_SUPABASE_ORIGIN,
      secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY ?? "",
    };
  }
  const url = new URL(config.url);
  if (
    url.origin !== ONLYAGENCIJA_SUPABASE_ORIGIN ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password ||
    !config.secretKey.trim()
  )
    throw new Error("Unavailable");
  return { url: url.origin, secretKey: config.secretKey };
}

/** Write-only aggregate counter. No request/identity data is retained. */
export async function handleAgencyEvent(
  request: Request,
  dependencies: AgencyCollectorDependencies = {},
) {
  const url = new URL(request.url);
  const host = resolveAgencyHost(url.hostname);
  if (
    !host ||
    (host.kind === "country" &&
      !INDEXABLE_AGENCY_MARKETS.includes(host.market.id))
  )
    return empty(404);
  if (url.pathname !== "/api/agency-events") return empty(404);
  if (request.method !== "POST") return empty(405);
  if (
    url.protocol !== "https:" &&
    !["localhost", "127.0.0.1"].includes(url.hostname)
  )
    return empty(403);
  if (
    request.headers.get("origin") !== url.origin ||
    ![null, "same-origin", "none"].includes(
      request.headers.get("sec-fetch-site"),
    )
  )
    return empty(403);
  if (
    request.headers.get("dnt") === "1" ||
    request.headers.get("sec-gpc") === "1" ||
    /bot|crawler|spider|headless|preview|lighthouse|pagespeed|facebookexternalhit|slurp/i.test(
      request.headers.get("user-agent") ?? "",
    )
  )
    return empty(204);
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return empty(415);
  if (Number(request.headers.get("content-length")) > 2048) return empty(413);
  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return empty(400);
    const chunks: Uint8Array[] = [];
    let length = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > 2048) {
          await reader.cancel();
          return empty(413);
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    raw = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return empty(400);
  }
  const input = analyticsInput.safeParse(raw);
  if (!input.success) return empty(400);
  try {
    const config = await configuration(dependencies.configuration);
    const apiHeaders = new Headers({
      "content-type": "application/json",
      apikey: config.secretKey,
    });
    if (
      /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(config.secretKey)
    )
      apiHeaders.set("authorization", `Bearer ${config.secretKey}`);
    const response = await (dependencies.fetch ?? fetch)(
      `${config.url}/rest/v1/rpc/onlyagencija_record_pageview`,
      {
        method: "POST",
        headers: apiHeaders,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          p_site: host.kind === "country" ? host.market.id : "global",
          p_market:
            host.kind === "country"
              ? host.market.id
              : (input.data.market ?? "global"),
          p_page: input.data.page,
          p_source: input.data.source,
        }),
      },
    );
    return empty(response.ok ? 204 : 503);
  } catch {
    return empty(503);
  }
}

/** Called by the dedicated agency Worker's existing hourly scheduled handler. */
export async function pruneAgencyAnalytics(
  dependencies: AgencyCollectorDependencies = {},
) {
  const config = await configuration(dependencies.configuration);
  const apiHeaders = new Headers({
    "content-type": "application/json",
    apikey: config.secretKey,
  });
  if (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(config.secretKey))
    apiHeaders.set("authorization", `Bearer ${config.secretKey}`);
  const response = await (dependencies.fetch ?? fetch)(
    `${config.url}/rest/v1/rpc/onlyagencija_prune_analytics`,
    {
      method: "POST",
      headers: apiHeaders,
      body: "{}",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) throw new Error("Agency analytics cleanup unavailable.");
}
