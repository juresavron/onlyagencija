import { Link, useNavigate } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import type { Creator } from "@/lib/creators";
import { useT, useTenant } from "@/hooks/useTenant";
import { localizedPath } from "@/tenants";

type City = { slug: string; name: string };

/**
 * Homepage hero: gradient/grid backdrop, headline, search box (owns its own
 * search input state), quick-city chips and the stat strip.
 */
export function HeroSection({
  creators,
  cities,
  topCities,
  isLoading,
}: {
  // citySlug so the cities stat can count POPULATED cities rather than the
  // registry, which lists every major city whether or not it has a creator.
  creators: Pick<Creator, "freeTrial" | "price" | "citySlug">[];
  cities: City[];
  topCities: City[];
  isLoading: boolean;
}) {
  const t = useT();
  const tenant = useTenant();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1100px 520px at 0% -10%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 60%), radial-gradient(900px 500px at 100% 100%, color-mix(in oklab, var(--primary) 8%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="mx-auto max-w-4xl px-4 pb-5 pt-5 text-center sm:pb-8 sm:pt-8 md:pb-10 md:pt-12">
        {/* Render server-provided content immediately; entrance animations
            must not delay the heading, search, or statistics. */}
        <h1 className="display mx-auto max-w-3xl text-balance max-sm:text-[clamp(2rem,8vw,3rem)] max-sm:leading-[1.08]">
          {t("home.hero.titlePrefix")}{" "}
          <span className="relative inline-block sm:whitespace-nowrap">
            <span className="relative z-10">{t("home.hero.titleAccent")}</span>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-2.5 -z-0 h-2.5 rounded-sm md:bottom-3 md:h-3.5"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in oklab, var(--primary) 28%, transparent), color-mix(in oklab, var(--primary) 10%, transparent))",
              }}
            />
          </span>
        </h1>

        <p className="lead mx-auto mt-3 max-w-xl text-pretty max-sm:text-base sm:mt-5">
          {t("home.hero.subtitle")}
        </p>

        {/* Plain HTML GET form as the no-JS/pre-hydration path (the action
            must be the tenant's PUBLIC localized path — same pattern as the
            404 page); the JS onSubmit stays as the enhanced client-side
            navigation. */}
        <form
          action={localizedPath(tenant, "/creators")}
          method="get"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/creators", search: q ? { q } : {} });
          }}
          className="mx-auto mt-4 flex w-full sm:mt-8 max-w-xl items-center gap-1 rounded-full border border-border bg-card p-1.5 text-left shadow-[var(--shadow-2)] transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/15"
        >
          <Search className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("home.hero.searchPlaceholder")}
            aria-label={t("home.hero.searchLabel")}
            className="field-text min-w-0 flex-1 bg-transparent px-2 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[transform,background-color] duration-[var(--dur-fast)] hover:bg-[var(--primary-hover)] active:scale-95"
            aria-label={t("home.hero.searchSubmit")}
          >
            {/* Arrow Nudge */}
            <ArrowRight className="arrow-nudge h-4 w-4" />
          </button>
        </form>

        {topCities.length > 0 && (
          <div className="mt-3 flex sm:mt-5 flex-wrap items-center justify-center gap-2 text-sm">
            <span className="microlabel">{t("home.hero.quickPick")}</span>{" "}
            {/* The separators are real text nodes, not decoration. Spacing
                here comes from the flex `gap`, so without them the chips are
                DOM-adjacent and the row's text content reads
                "Quick picks:SplitZagrebDubrovnikOsijekPulaall cities" — which
                is verbatim what Google pulled into the hrvatskafans.com
                snippet, and what an AI crawler reads off the page. A flex
                container drops whitespace-only nodes from LAYOUT, so these
                cost nothing visually while restoring word boundaries for
                every text extractor. */}
            {topCities.map((ct) => (
              <Fragment key={ct.slug}>
                <Link
                  to="/city/$city"
                  params={{ city: ct.slug }}
                  className="chip chip-sm"
                >
                  {ct.name}
                </Link>{" "}
              </Fragment>
            ))}
            <Link
              to="/cities"
              className="inline-flex min-h-[32px] items-center px-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-11"
            >
              {t("home.hero.allCities")}
            </Link>
          </div>
        )}

        {/* Empty tenants render no stats band — a row of zeros reads as a dead
            site; only show it while loading or once there are real numbers.
            The band states inventory facts only (creators, cities, free
            profiles) — never counts of our own labels ("verified", "trending"),
            which read as self-praise rather than information. */}
        {(isLoading || creators.length > 0) &&
          (() => {
            const freeCount = creators.filter(
              (c) => !c.freeTrial && c.price <= 0,
            ).length;
            const stats = [
              { value: creators.length, label: t("home.stats.creators") },
              // Cities WITH a creator in them, not registry size. The
              // registry carries every major city in the country so the
              // /cities page has somewhere to grow into; counting it here
              // claimed coverage the roster does not have — 43 of ~250
              // registry cities network-wide actually hold a creator.
              {
                value: new Set(creators.map((c) => c.citySlug).filter(Boolean))
                  .size,
                label: t("home.stats.cities"),
              },
              ...(freeCount > 0
                ? [{ value: freeCount, label: t("dir.card.free") }]
                : []),
            ];
            return (
              <dl
                className={`mx-auto mt-4 grid sm:mt-6 max-w-2xl ${stats.length === 3 ? "grid-cols-3" : "grid-cols-2"} divide-x divide-border/70 overflow-hidden rounded-2xl border border-border bg-card/60 shadow-[var(--shadow-1)] backdrop-blur dark:bg-card/40`}
              >
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="px-3 py-3 text-center sm:px-4 sm:py-5"
                  >
                    <dt className="microlabel">{s.label}</dt>
                    <dd className="stat mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl [font-family:var(--font-display)]">
                      {isLoading && creators.length === 0 ? (
                        <span
                          aria-hidden
                          className="shimmer mx-auto block h-8 w-14 rounded-md"
                        />
                      ) : (
                        s.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            );
          })()}
      </div>
    </section>
  );
}
