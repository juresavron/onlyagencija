import { describe, expect, it } from "vitest";
import { htmlCacheKey } from "./html-cache-key";

describe("public HTML cache isolation", () => {
  const req = (host: string, country: string) =>
    new Request(`https://${host}/`, { headers: { "cf-ipcountry": country } });
  it("preserves host and visitor-country boundaries", () => {
    const hr = htmlCacheKey(req("hrvatskafans.com", "HR"), false);
    expect(hr).not.toBe(htmlCacheKey(req("hrvatskafans.com", "NO"), false));
    expect(hr).not.toBe(htmlCacheKey(req("norge-fans.com", "HR"), false));
    expect(hr).toBe(htmlCacheKey(req("hrvatskafans.com", "hr"), false));
  });
  it("keeps machine routes independent of visitor geo", () => {
    const request = new Request("https://hrvatskafans.com/sitemap.xml");
    expect(htmlCacheKey(request, true)).toBe(request.url);
  });
});
