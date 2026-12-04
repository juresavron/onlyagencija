import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * `generateCreatorCopy` against the one behaviour of supabase-js that decides
 * whether the operator sees a usable error or a shrug.
 *
 * `functions.invoke()` throws `FunctionsHttpError` for ANY non-2xx and returns
 * `{ data: null, error }` WITHOUT parsing the response body. Every case where
 * `generate-creator-copy` has something worth saying — no provider key and
 * where to put it, too few published profiles on this site to few-shot from,
 * the provider's own refusal — is a non-2xx carrying that text in its body. So
 * the useful message is exactly the one the SDK drops, and the operator gets
 * "Edge Function returned a non-2xx status code" for every distinct failure.
 *
 * These tests pin the recovery: read the body off the unread Response that the
 * error still carries.
 */

const invoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: (...a: unknown[]) => invoke(...a) } },
}));

const { generateCreatorCopy } = await import("./copy-ai");

/** What supabase-js hands back for a non-2xx: data null, body unread. */
function httpFailure(status: number, body: unknown) {
  const error = Object.assign(
    new Error("Edge Function returned a non-2xx status code"),
    {
      name: "FunctionsHttpError",
      context: new Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" },
      }),
    },
  );
  return { data: null, error };
}

const FACTS = { name: "Lara" };

beforeEach(() => invoke.mockReset());

describe("generateCreatorCopy", () => {
  it("surfaces the provider's own failure text from a 502 body", async () => {
    invoke.mockResolvedValue(
      httpFailure(502, {
        ok: false,
        error: "provider_failed",
        hint: "gemini: API key not valid. Please pass a valid API key.",
      }),
    );
    await expect(generateCreatorCopy("hr", FACTS)).rejects.toThrow(
      "gemini: API key not valid. Please pass a valid API key.",
    );
  });

  it("surfaces the missing-key hint from a 500 body", async () => {
    invoke.mockResolvedValue(
      httpFailure(500, {
        ok: false,
        error: "provider_key_missing",
        hint: "No provider key found. Set one of GEMINI_API_KEY, … in Supabase -> Edge Functions -> Secrets.",
      }),
    );
    await expect(generateCreatorCopy("hr", FACTS)).rejects.toThrow(
      /Set one of GEMINI_API_KEY/,
    );
  });

  it("surfaces the not-enough-examples hint from a 400 body", async () => {
    invoke.mockResolvedValue(
      httpFailure(400, {
        ok: false,
        error: "not_enough_examples",
        hint: "Only 2 published profile(s) on HR are complete enough to learn the style from. Write a few by hand first.",
      }),
    );
    await expect(generateCreatorCopy("hr", FACTS)).rejects.toThrow(
      /Only 2 published profile\(s\) on HR/,
    );
  });

  it("falls back to error plus status when the body is not the function's envelope", async () => {
    // A crashed worker or relay timeout returns HTML, so there is no hint to
    // find — the status is the only thing that distinguishes the failures.
    const error = Object.assign(
      new Error("Edge Function returned a non-2xx status code"),
      {
        name: "FunctionsHttpError",
        context: new Response("<html>gateway</html>", {
          status: 546,
          headers: { "content-type": "text/html" },
        }),
      },
    );
    invoke.mockResolvedValue({ data: null, error });
    await expect(generateCreatorCopy("hr", FACTS)).rejects.toThrow(
      "Edge Function returned a non-2xx status code (HTTP 546)",
    );
  });

  it("returns the copy on success", async () => {
    const copy = {
      description: "d",
      bio: "b",
      bio_long: "bl",
      categories: ["Solo"],
    };
    invoke.mockResolvedValue({ data: { ok: true, copy }, error: null });
    await expect(generateCreatorCopy("hr", FACTS)).resolves.toEqual(copy);
  });

  it("sends the tenant's language and country so the copy lands localized", async () => {
    invoke.mockResolvedValue({
      data: {
        ok: true,
        copy: { description: "d", bio: "", bio_long: "", categories: [] },
      },
      error: null,
    });
    await generateCreatorCopy("hr", FACTS);
    expect(invoke).toHaveBeenCalledWith(
      "generate-creator-copy",
      expect.objectContaining({
        body: expect.objectContaining({
          siteId: "hr",
          language: "Croatian",
          countryName: "Hrvatska",
          name: "Lara",
        }),
      }),
    );
  });
});
