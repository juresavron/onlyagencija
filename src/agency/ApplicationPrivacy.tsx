import { conversationCopy } from "./conversation-copy";
import { marketHome } from "./market-links";
import { useApplicationI18n } from "./application-i18n";
import { useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import { services } from "./content";
import { getMarket } from "./markets";
import { creatorStages } from "./support-plan";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import { globalEditorialHref } from "./editorial/global-paths";
import { resolveCurrentAgencyHost } from "./host.functions";
import { getPrivacyPolicyCopy } from "./locales/privacy-policy-copy";
import { getAnalyticsPrivacyCopy } from "./analytics/privacy-copy";

function applicationReturn(requested: string | null) {
  if (!requested) return null;
  try {
    const url = new URL(requested, "https://onlyagencija.invalid");
    if (
      url.origin !== "https://onlyagencija.invalid" ||
      url.pathname !== "/apply"
    ) {
      return null;
    }
    const query = new URLSearchParams();
    const market = url.searchParams.get("market");
    const service = url.searchParams.get("service");
    const stage = url.searchParams.get("stage");
    if (market && getMarket(market)) query.set("market", market);
    if (service && services.some((item) => item.id === service)) {
      query.set("service", service);
    }
    const selected = [
      ...new Set((url.searchParams.get("services") ?? "").split(",")),
    ].filter((id) => services.some((item) => item.id === id));
    if (selected.length) query.set("services", selected.join(","));
    if (stage && creatorStages.some((item) => item.id === stage))
      query.set("stage", stage);
    if (url.searchParams.get("intent") === "directory")
      query.set("intent", "directory");
    return query.size ? `/apply?${query}` : "/apply";
  } catch {
    return null;
  }
}

export default function ApplicationPrivacy() {
  const { t, agencyCatalog } = useApplicationI18n();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const params = new URLSearchParams(search);
  const openedInTab = params.get("view") === "tab";
  let returnTo = applicationReturn(params.get("returnTo"));
  const marketId = agencyCatalog?.marketId;
  const policy = getPrivacyPolicyCopy(marketId);
  const analyticsPrivacy = getAnalyticsPrivacyCopy(marketId);
  const withdrawalHref = marketId
    ? `/application/withdraw?market=${encodeURIComponent(marketId)}`
    : "/application/withdraw";
  if (returnTo && marketId) {
    const url = new URL(returnTo, "https://onlyagencija.invalid");
    url.searchParams.set("market", marketId);
    returnTo = `${url.pathname}${url.search}`;
  }
  const homeHref = marketId ? marketHome(marketId) : "/";
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const paths = editorialPaths[marketId ?? "united-kingdom"];
  const servicesHref = marketId
    ? agencyEditorialHref(marketId, "services", undefined, countryHost)!
    : "/services";
  const guidesHref = marketId
    ? agencyEditorialHref(marketId, "blog", undefined, countryHost)!
    : globalEditorialHref("blog")!;
  const statusHref =
    returnTo ?? (marketId ? `/apply?market=${marketId}` : "/apply");
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          breadcrumbLabel={t("breadcrumbAria")}
          breadcrumbs={[
            { label: t("home"), to: homeHref },
            { label: t("privacyNav") },
          ]}
          eyebrow={t("privacyEyebrow")}
          title={t("privacyTitle")}
          lead={
            PUBLIC_APPLICATIONS_OPEN
              ? policy.privacyLead
              : t("closedLegalTitle")
          }
        />
        {!PUBLIC_APPLICATIONS_OPEN && (
          <aside
            className="mb-7 rounded-xl border border-border bg-muted/30 p-4"
            role="note"
            aria-label={t("closedLegalTitle")}
          >
            <p className="copy">{t("closedLegalNotice")}</p>
            <details className="mt-3">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold">
                {t("privacyLaunchTitle")}
              </summary>
              <p className="caption mt-2">{t("privacyLaunch")}</p>
            </details>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {[
                [statusHref, t("closedStatusLink")],
                [servicesHref, paths.servicesLabel],
                [guidesHref, paths.blogLabel],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
                >
                  {label}
                </a>
              ))}
            </div>
            {openedInTab && (
              <p className="caption mt-3">{t("closedTabHelp")}</p>
            )}
          </aside>
        )}
        {openedInTab && PUBLIC_APPLICATIONS_OPEN && (
          <div
            className="mb-7 rounded-xl border border-border bg-muted/30 p-4"
            role="note"
          >
            <h2 className="text-sm font-semibold">{t("privacyTabTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("privacyTabHelp")}
            </p>
          </div>
        )}
        <div className="space-y-7">
          <section aria-labelledby="privacy-analytics">
            <h2 className="h3" id="privacy-analytics">
              {analyticsPrivacy.title}
            </h2>
            <p className="copy mt-3">{analyticsPrivacy.text}</p>
          </section>
          {PUBLIC_APPLICATIONS_OPEN && (
            <section aria-labelledby="privacy-operator">
              <h2 className="h3" id="privacy-operator">
                {policy.operatorTitle}
              </h2>
              <p className="copy mt-3">{policy.operator}</p>
              <p className="copy mt-3">{conversationCopy(marketId).terms}</p>
            </section>
          )}
          <section aria-labelledby="privacy-details">
            <h2 className="h3" id="privacy-details">
              {t("privacyShareTitle")}
            </h2>
            <p className="copy mt-3">{t("privacyShare")}</p>
            <p className="copy mt-3">{t("privacyAvoid")}</p>
          </section>
          {[
            [
              "privacy-use",
              PUBLIC_APPLICATIONS_OPEN
                ? policy.reviewTitle
                : t("privacyUseTitle"),
              PUBLIC_APPLICATIONS_OPEN ? policy.review : t("privacyUse"),
            ],
            [
              "privacy-publication",
              t("privacyPublicationTitle"),
              t("privacyPublication"),
            ],
            ["privacy-draft", t("privacyDraftTitle"), t("privacyDraft")],
            ...(PUBLIC_APPLICATIONS_OPEN
              ? [["privacy-retention", policy.retentionTitle, policy.retention]]
              : [
                  [
                    "privacy-launch",
                    t("privacyLaunchTitle"),
                    t("privacyLaunch"),
                  ],
                ]),
          ].map(([id, title, text]) => (
            <section
              key={id}
              aria-labelledby={id}
              className={
                id === "privacy-launch"
                  ? "border-l-2 border-primary pl-5"
                  : undefined
              }
            >
              <h2 className="h3" id={id}>
                {title}
              </h2>
              <p className="copy mt-3">{text}</p>
            </section>
          ))}
          {PUBLIC_APPLICATIONS_OPEN && (
            <section aria-labelledby="privacy-withdrawal">
              <h2 className="h3" id="privacy-withdrawal">
                {policy.withdrawalTitle}
              </h2>
              <p className="copy mt-3">{policy.withdrawal}</p>
              <a
                href={withdrawalHref}
                className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-4"
              >
                {policy.withdrawalNav}
              </a>
            </section>
          )}
        </div>
        <div className="mt-8 border-t border-border pt-5">
          {openedInTab ? (
            <p className="text-sm text-muted-foreground">
              {t(
                PUBLIC_APPLICATIONS_OPEN ? "privacyCloseTab" : "closedTabHelp",
              )}
            </p>
          ) : returnTo ? (
            <a href={returnTo} className="btn btn-primary">
              {t(PUBLIC_APPLICATIONS_OPEN ? "privacyReturn" : "closedReturn")}
            </a>
          ) : (
            <div className="text-sm text-muted-foreground">
              <p>{t("privacyOtherReturn")}</p>
              <a
                href={marketId ? `${homeHref}#services` : "/services"}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {t("privacyServices")}
              </a>
            </div>
          )}
        </div>
      </div>
    </AgencyFrame>
  );
}
