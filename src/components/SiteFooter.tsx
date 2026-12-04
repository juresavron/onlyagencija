import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { useContext } from "react";
import { QueryClientContext } from "@tanstack/react-query";
import { useCities } from "@/lib/useCities";
import { selectPopulatedCities } from "@/lib/creator-lists";
import { useT, useTenant } from "@/hooks/useTenant";
import { hasBlog } from "@/tenants/content/blog";

const FOOTER_LINK_CLASS =
  "inline-flex min-h-8 items-center transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-foreground pointer-coarse:min-h-11";

export function SiteFooter() {
  const t = useT();
  const tenant = useTenant();
  const [wordmarkPrefix, wordmarkAccent] = tenant.wordmark;
  // The root 404/error boundaries render the footer outside
  // QueryClientProvider; guard the cities query so chrome never crashes there.
  const hasQueryClient = useContext(QueryClientContext) != null;
  return (
    <footer className="bg-muted/30 dark:bg-card/30">
      <div className="rule-fade" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="flex items-center transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:opacity-80"
            >
              <div className="wordmark">
                {wordmarkPrefix}
                <span className="text-primary">{wordmarkAccent}.</span>
              </div>
            </Link>
            <p className="copy mt-4 max-w-xs">{t("shared.footer.tagline")}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
            <FooterCol title={t("shared.footer.colDirectory")}>
              <Link to="/creators" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkAllCreators")}
              </Link>
              <Link to="/cities" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkByCity")}
              </Link>
              {/* Real landing routes, not canonicalized-away sort params —
                  these footer links previously pointed at /creators?sort=…
                  whose canonical folded them back into /creators. */}
              <Link to="/best" className={FOOTER_LINK_CLASS}>
                {t("nav.best")}
              </Link>
              <Link to="/new" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkNew")}
              </Link>
              <Link to="/free" className={FOOTER_LINK_CLASS}>
                {t("nav.free")}
              </Link>
              <Link to="/creators" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkPopular")}
              </Link>
              <Link to="/add-profile" className={FOOTER_LINK_CLASS}>
                {t("shared.addProfile")}
              </Link>
              <Link to="/faq" className={FOOTER_LINK_CLASS}>
                {t("nav.faq")}
              </Link>
              {hasBlog(tenant.key) && (
                <Link to="/blog" className={FOOTER_LINK_CLASS}>
                  Blog
                </Link>
              )}
            </FooterCol>

            <FooterCol title={t("shared.footer.colCities")}>
              {hasQueryClient ? <FooterCityLinks /> : <FooterCitiesEmpty />}
            </FooterCol>

            <FooterCol title={t("shared.footer.colLegal")}>
              <Link to="/terms" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkTerms")}
              </Link>
              <Link to="/privacy" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkPrivacy")}
              </Link>
              <Link to="/dmca" className={FOOTER_LINK_CLASS}>
                {t("shared.footer.linkDmca")}
              </Link>
              <Link to="/contact" className={FOOTER_LINK_CLASS}>
                {t("nav.contact")}
              </Link>
            </FooterCol>
          </div>
        </div>

        {/* Centered Edition: the bottom bar stacks on the symmetric axis at
            every breakpoint — copyright line centered, back-to-top beneath. */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-[var(--hairline)] pt-6 text-center">
          <div className="stat text-xs text-muted-foreground">
            {t("shared.footer.copyright", {
              year: new Date().getFullYear(),
              site: tenant.name,
            })}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn btn-secondary btn-sm"
          >
            <ArrowUp className="h-3.5 w-3.5" /> {t("shared.footer.backToTop")}
          </button>
        </div>
      </div>
    </footer>
  );
}

/* Split out so SiteFooter itself never calls useQuery — this subtree only
   mounts when a QueryClientProvider is present. */
function FooterCityLinks() {
  const { cities, creators } = useCities();
  const populatedCities = selectPopulatedCities(cities, creators, 8);
  if (populatedCities.length === 0) return <FooterCitiesEmpty />;
  return (
    <>
      {populatedCities.map((ct) => (
        <Link
          key={ct.slug}
          to="/city/$city"
          params={{ city: ct.slug }}
          className={FOOTER_LINK_CLASS}
        >
          {ct.name}
        </Link>
      ))}
    </>
  );
}

function FooterCitiesEmpty() {
  const t = useT();
  return (
    <span className="inline-flex min-h-8 items-center text-muted-foreground">
      {t("shared.footer.comingSoon")}
    </span>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="microlabel mb-3">{title}</div>
      <div className="flex flex-col gap-1 text-sm text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
