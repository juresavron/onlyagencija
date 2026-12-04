// Returns the geo-resolved country for the current request.
// Used by `__root.tsx` to inject `window.__GEO__` so client tracking events
// can forward the SSR-resolved country to the Supabase edge functions
// (which sit at *.supabase.co with no cf-ipcountry header of their own).
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { resolveCountry, type GeoSource } from "./geo.server";

export type GeoPayload = {
  country: string | null;
  source: GeoSource;
};

export const getGeo = createServerFn({ method: "GET" }).handler(async (): Promise<GeoPayload> => {
  const request = getRequest();
  const { country, source } = resolveCountry(request);
  return { country, source };
});
