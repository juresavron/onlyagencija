import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { resolveAgencyHost, type AgencyHost } from "./hosts";

/** No tenant fallback: server and browser recognize only this agency's hosts. */
export const resolveCurrentAgencyHost: () => AgencyHost | undefined =
  createIsomorphicFn()
    .server(() => resolveAgencyHost(new URL(getRequest().url).hostname))
    .client(() => resolveAgencyHost(window.location.hostname));
