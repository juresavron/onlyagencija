import { expect, it, vi } from "vitest";
import { handleApplicationRequest } from "./applications.server";
import { publishedEquivalent, marketHome } from "./market-links";
const origin = "https://onlytopagency.com";
const form = {
  intent: "conversation",
  email: "hello@example.invalid",
  consent: true,
  adult: true,
  market: "poland",
};
const save = vi.fn(async () => {});
const call = (
  data: unknown,
  site = origin,
  store: { save: typeof save } | null = { save },
) =>
  handleApplicationRequest(
    new Request(origin + "/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json", origin: site },
      body: JSON.stringify(data),
    }),
    { store },
  );
it("stores only a consented, private email request using the withdrawal reference", async () => {
  save.mockClear();
  const response = await call(form);
  expect(response.status).toEqual(201);
  expect(await response.json()).toEqual({
    reference: expect.stringMatching(/^OA-/),
  });
  expect(save).toHaveBeenCalledWith(
    expect.objectContaining({
      market: "poland",
      email: form.email,
      consent: true,
      name: "Conversation request",
    }),
  );
});
it("blocks nonadults, unconsented, cross-site, unknown and excess data before writes", async () => {
  save.mockClear();
  for (const fields of [
    { adult: false },
    { adult: "true" },
    { adult: undefined },
    { consent: false },
    { email: "xx" },
    { market: "guess" },
    { photos: ["anything"] },
    { profileUrl: "https://example.org/" },
    { message: "extra" },
    { name: "No" },
  ])
    expect((await call({ ...form, ...fields })).status).toBe(400);
  for (const site of ["", "https://example.invalid"])
    expect((await call(form, site)).status).toBe(403);
  expect((await call(form, origin, null)).status).toBe(503);
  expect(save).not.toHaveBeenCalled();
});
it("only redirects matched paths to approved live equivalents", () => {
  expect(marketHome("romania")).toBe(origin + "/markets/romania");
  expect(publishedEquivalent("/markets/romania")).toBeUndefined();
  expect(publishedEquivalent("/markets/poland/guides/fees")).toBe(
    "https://onlytopagencypolska.com/poradniki/oplaty-agencji-onlyfans",
  );
  expect(publishedEquivalent("/markets/argentina/services")).toBe(
    "https://onlytopagencyargentina.com/servicios",
  );
  for (const path of [
    "/markets/ukraine/insights",
    "/markets/unknown",
    "/markets/poland/guides/invalid",
    "/markets/greece/apply",
  ])
    expect(publishedEquivalent(path)).toBeUndefined();
});
