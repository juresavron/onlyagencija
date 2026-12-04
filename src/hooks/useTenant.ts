import { createContext, useContext } from "react";
import { useRouteContext } from "@tanstack/react-router";
import type { SiteConfig } from "@/tenants";
import { DEV_TENANT } from "@/tenants";
import {
  getMessages,
  msg,
  tenantParams,
  type MessageKey,
  type Messages,
} from "@/i18n";

/**
 * Forces the English catalog for a subtree regardless of the tenant's own
 * language. The admin panel is the operator's tool and must always read in
 * English, even when it is served on a non-English tenant domain (e.g.
 * greecefans.com/admin) — otherwise shared UI (MultiSelect, image upload,
 * cropper) leaks the tenant language into the operator's forms. Default false,
 * so public pages are unaffected.
 */
export const EnglishUIContext = createContext(false);

/**
 * The resolved tenant for the current request/page. Set by the root route's
 * beforeLoad; DEV_TENANT only covers transient states (e.g. error boundaries
 * rendered outside a resolved match).
 */
export function useTenant(): SiteConfig {
  const ctx = useRouteContext({ from: "__root__" }) as { tenant?: SiteConfig };
  return ctx.tenant ?? DEV_TENANT;
}

/** The tenant's message catalog (English when the English-UI scope is on). */
export function useMessages(): Messages {
  const tenant = useTenant();
  const forceEn = useContext(EnglishUIContext);
  return getMessages(forceEn ? "en" : tenant.locale.lang);
}

/**
 * Translate helper: const t = useT(); t("nav.home"). The tenant's base
 * params ({site}, {country}, {demonym}) are always available to catalog
 * strings; explicit params win on collision.
 */
export function useT() {
  const tenant = useTenant();
  const forceEn = useContext(EnglishUIContext);
  const catalog = getMessages(forceEn ? "en" : tenant.locale.lang);
  const base = tenantParams(tenant);
  return (key: MessageKey, params?: Record<string, string | number>) =>
    msg(catalog, key, { ...base, ...params });
}
