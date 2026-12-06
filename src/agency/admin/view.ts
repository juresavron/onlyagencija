import { APPLICATION_STATUSES, type AdminApplicationStatus } from "./contracts";
import { isApplicationMarket } from "../application-context";

export type AdminView = {
  application?: string;
  status?: AdminApplicationStatus;
  market?: string;
  page: number;
};
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function readAdminView(search: string): AdminView {
  const params = new URLSearchParams(search);
  const application = params.get("application") ?? "";
  const status = params.get("status");
  const section = params.get("section");
  const market = adminMarketForSection(
    section === "analytics" || section === "content" ? section : "applications",
    params.get("market") ?? undefined,
  );
  const rawPage = params.get("page") ?? "1";
  const page = /^\d+$/.test(rawPage) ? Number(rawPage) : 1;
  return {
    ...(uuid.test(application) ? { application } : {}),
    ...(APPLICATION_STATUSES.some((value) => value === status)
      ? { status: status as AdminApplicationStatus }
      : {}),
    ...(market ? { market } : {}),
    page: Number.isSafeInteger(page) && page >= 1 && page <= 100_000 ? page : 1,
  };
}

/** International is an intake filter; analytics and blogs use localized filters. */
export function adminMarketForSection(
  section: "applications" | "analytics" | "content",
  market?: string,
) {
  return isApplicationMarket(market) &&
    !(section !== "applications" && market === "global")
    ? market
    : undefined;
}
export function adminViewHref(view: AdminView) {
  const params = new URLSearchParams();
  if (view.application) params.set("application", view.application);
  if (view.status) params.set("status", view.status);
  if (view.market) params.set("market", view.market);
  if (view.page > 1) params.set("page", String(view.page));
  const safe = readAdminView(params.toString());
  const result = new URLSearchParams();
  if (safe.application) result.set("application", safe.application);
  if (safe.status) result.set("status", safe.status);
  if (safe.market) result.set("market", safe.market);
  if (safe.page > 1) result.set("page", String(safe.page));
  return result.size ? `/agency-admin?${result}` : "/agency-admin";
}
export type ActivationLink = {
  kind: "none" | "invite" | "invalid";
  tokenHash: string | null;
  cleanHref: string;
};
/** Pure parser; the UI scrubs the address before any session or activation request. */
export function parseActivationLink(href: string): ActivationLink {
  const url = new URL(href);
  const fragment = new URLSearchParams(url.hash.replace(/^#\??/, ""));
  const queryCredential = [
    "token_hash",
    "tokenHash",
    "access_token",
    "refresh_token",
    "code",
    "error",
    "error_description",
  ].some((key) => url.searchParams.has(key));
  const tokenHash = fragment.get("token_hash");
  const invitation =
    queryCredential ||
    tokenHash !== null ||
    [
      "tokenHash",
      "error",
      "error_description",
      "access_token",
      "refresh_token",
    ].some((key) => fragment.has(key));
  const valid =
    !queryCredential &&
    tokenHash !== null &&
    /^[A-Za-z0-9_-]{20,256}$/.test(tokenHash);
  let cleanHref =
    adminViewHref(readAdminView(url.search)) +
    (!invitation && url.hash === "#agency-admin-main" ? url.hash : "");
  const section = url.searchParams.get("section");
  if (!invitation && (section === "analytics" || section === "content")) {
    const clean = new URL(cleanHref, url.origin);
    clean.searchParams.set("section", section);
    cleanHref = clean.pathname + clean.search + clean.hash;
  }
  return {
    kind: invitation ? (valid ? "invite" : "invalid") : "none",
    tokenHash: valid ? tokenHash : null,
    cleanHref,
  };
}
export const STATUS_LABELS: Record<AdminApplicationStatus, string> = {
  new: "New",
  reviewing: "Reviewing",
  contacted: "Contacted",
  closed: "Closed",
};

/** Availability follows the public release flag, never an old UI snapshot. */
export function adminIntakeCopy(open: boolean) {
  return open
    ? {
        label: "Applications open",
        empty:
          "Applications are open. New submissions will appear here for private review. Use Refresh to check for applications.",
      }
    : {
        label: "Applications closed",
        empty:
          "Applications are currently closed. Existing submissions remain available for private review.",
      };
}
export function adminDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}
export function photoSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MiB`
    : `${Math.max(1, Math.ceil(bytes / 1024))} KiB`;
}
