// IndexNow integration (Bing / DuckDuckGo / Yandex / Seznam — Google does not
// participate and retired sitemap ping in June 2023; Google discovery stays
// robots.txt `Sitemap:` + Search Console).
//
// The key is deliberately public — the protocol authenticates by serving the
// key back from the submitting host (see the /{key}.txt handler in server.ts),
// not by keeping it secret. One key serves every tenant host.

export const INDEXNOW_KEY = "f7c2a4de91b84d0c8a51e3b6f0d97a25";

/**
 * Submit changed URLs for one tenant host. Fire-and-forget semantics: errors
 * are returned, never thrown, so a search-engine outage can't fail an admin
 * save. Caps at 10k URLs per the protocol.
 */
export async function submitIndexNow(
  host: string,
  urls: string[],
): Promise<{ ok: boolean; status: number | null; error: string | null }> {
  if (urls.length === 0) return { ok: true, status: null, error: null };
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
        urlList: urls.slice(0, 10_000),
      }),
    });
    // 200/202 = accepted; anything else is a soft failure worth logging.
    return {
      ok: res.status === 200 || res.status === 202,
      status: res.status,
      error: null,
    };
  } catch (e) {
    return { ok: false, status: null, error: (e as Error).message };
  }
}
