import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  X,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorCardSkeleton } from "@/components/CreatorCardSkeleton";
import { CreatorGrid } from "@/components/CreatorGrid";
import { useCreators, creatorsQueryOptions } from "@/lib/useCreators";
import {
  canonical,
  jsonLd,
  breadcrumbSchema,
  collectionPageSchema,
  buildMeta,
  creatorListItems,
  onPageMonthStamp,
  ROBOTS_NOINDEX,
} from "@/lib/seo";
import {
  ALL_CREATORS as ALL,
  isInternalCreatorSearch,
  selectDirectoryCreators,
  type DirectorySort as SortKey,
} from "@/lib/creator-lists";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";

const searchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  city: fallback(z.string(), ALL).optional(),
  cat: fallback(z.string(), ALL).optional(),
  sort: fallback(
    z.enum(["popular", "new", "price-asc", "price-desc", "alpha"]),
    "popular",
  ).optional(),
});

export const Route = createFileRoute("/creators")({
  validateSearch: zodValidator(searchSchema),
  // Keep the head in step with filtered client navigations as well as SSR.
  loaderDeps: ({ search }) => ({
    q: search.q,
    city: search.city,
    cat: search.cat,
    sort: search.sort,
  }),
  loader: async ({ context }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const data = await context.queryClient.ensureQueryData(
      creatorsQueryOptions(tenant.key),
    );
    return { creators: data ?? [] };
  },
  head: ({ match, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const title = msg(m, "dir.creators.metaTitle", { ...tp, site: t.name });
    const desc = msg(m, "dir.creators.metaDesc", { ...tp, site: t.name });
    const url = canonical(t, "/creators");
    const creators = loaderData?.creators ?? [];
    const filters = match.search;
    const visible = selectDirectoryCreators(creators, filters);
    const base = buildMeta(t, {
      title,
      description: desc,
      path: "/creators",
      dated: creators.length > 0,
    });
    return {
      ...base,
      // Internal name searches remain crawlable so Google can read this
      // instruction and the canonical. Dedicated city/category pages retain
      // their existing indexability; this does not block all filter variants.
      meta: isInternalCreatorSearch(filters)
        ? [
            ...base.meta,
            { name: "robots", content: ROBOTS_NOINDEX },
            { name: "googlebot", content: ROBOTS_NOINDEX },
          ]
        : base.meta,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            { name: msg(m, "nav.creators", tp), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.creators.h1", tp),
            description: desc,
            items: creatorListItems(t, visible, visible.length),
          }),
        ),
      ],
    };
  },
  component: AllCreatorsPage,
});

function AllCreatorsPage() {
  const t = useT();
  const tenant = useTenant();
  // Only a recorded editorial review can supply a freshness date.
  const stampDate = onPageMonthStamp(tenant);
  const { data: creators = [], isLoading } = useCreators();
  const search = Route.useSearch();
  const q = search.q ?? "";
  const city = search.city ?? ALL;
  const category = search.cat ?? ALL;
  const sort = (search.sort ?? "popular") as SortKey;
  const navigate = useNavigate({ from: "/creators" });
  type SearchState = { q: string; city: string; cat: string; sort: SortKey };
  const update = (patch: Partial<SearchState>) =>
    navigate({
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
    });
  // The search box types into LOCAL state and syncs to the URL behind a
  // debounce — a navigation + history.replaceState per keystroke made typing
  // janky. Chip/sort changes stay immediate (single discrete actions).
  const [qInput, setQInput] = useState(q);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const setQ = (v: string) => {
    setQInput(v);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => update({ q: v }), 250);
  };
  // External URL changes (back button, reset chips) win over stale input.
  useEffect(() => {
    setQInput(q);
  }, [q]);
  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    },
    [],
  );
  const setCity = (v: string) => update({ city: v });
  const setCategory = (v: string) => update({ cat: v });
  const setSort = (v: SortKey) => update({ sort: v });
  const reset = () => {
    setQInput("");
    update({ q: "", city: ALL, cat: ALL });
  };

  const cityNames = useMemo(
    // Skip no-city ("nationwide") creators so "-" is never a filter option.
    () =>
      Array.from(
        new Set(creators.filter((c) => c.citySlug).map((c) => c.city)),
      ).sort(),
    [creators],
  );
  const allCategories = useMemo(
    () => Array.from(new Set(creators.flatMap((c) => c.categories))).sort(),
    [creators],
  );

  const filtered = useMemo(
    () => selectDirectoryCreators(creators, { q, city, cat: category, sort }),
    [q, city, category, sort, creators],
  );

  const resultCount =
    filtered.length === 1
      ? t("dir.results.one", { count: filtered.length })
      : t("dir.results.many", { count: filtered.length });

  // A tenant with zero visible creators is *launching*, not "filtered to
  // nothing" — showing search/sort/reset chrome with no data behind it reads
  // as broken. Branch on data emptiness, not on the filtered result.
  const isEmptyDirectory = !isLoading && creators.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.creators") },
          ]}
          title={t("dir.creators.h1")}
          // In the launch state a "0 results" lead would contradict the
          // "opening soon" card right under it — the launch copy carries
          // the message alone.
          lead={
            isEmptyDirectory
              ? undefined
              : t("dir.creators.lead", {
                  count: filtered.length,
                  site: tenant.name,
                })
          }
          // Inventory counts do not manufacture a new review date.
          stamp={
            creators.length > 0 && stampDate
              ? t("dir.updatedLine", {
                  date: stampDate,
                  count: creators.length,
                })
              : undefined
          }
        />

        {/* Launch state hides the whole filter bar — a search box, sort
            select and reset chips over an empty catalog are dead controls. */}
        {!isEmptyDirectory && (
          <div className="-mx-4 mb-6 px-4 py-4 sm:mx-0 sm:rounded-xl sm:border sm:border-border sm:bg-card sm:p-5 sm:shadow-[var(--shadow-1)]">
            {/* Row 1: search + sort — stacked on mobile so neither the search
              placeholder nor the sort label ever clips; side by side from sm. */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <div className="relative w-full min-w-0 sm:w-auto sm:flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <input
                  id="creators-search"
                  name="q"
                  type="search"
                  autoComplete="off"
                  value={qInput}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("dir.search.placeholder")}
                  aria-label={t("dir.search.label")}
                  className="field-text h-11 w-full rounded-full border border-border bg-background pl-11 pr-11 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15"
                />
                {qInput && (
                  /* Touch comfort: the clear control grows to a full 44px hit
                   area on coarse pointers, flush with the input's end cap. */
                  <button
                    type="button"
                    onClick={() => setQ("")}
                    aria-label={t("dir.search.clear")}
                    className="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground pointer-coarse:right-0 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="relative w-full shrink-0 sm:w-auto">
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <select
                  id="creators-sort"
                  name="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  aria-label={t("dir.sort.label")}
                  className="field-text h-11 w-full cursor-pointer appearance-none rounded-full border border-border bg-background pl-9 pr-9 font-medium text-foreground focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15 sm:w-[220px]"
                >
                  <option value="popular">{t("dir.sort.popular")}</option>
                  <option value="new">{t("dir.sort.new")}</option>
                  <option value="price-asc">{t("dir.sort.priceAsc")}</option>
                  <option value="price-desc">{t("dir.sort.priceDesc")}</option>
                  <option value="alpha">{t("dir.sort.alpha")}</option>
                </select>
              </div>
            </div>

            {/* Row 2: city chips */}
            {cityNames.length > 0 && (
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="microlabel">{t("dir.filter.city")}</span>
                </div>
                <div className="scroll-row -mx-4 gap-1.5 px-4 sm:mx-0 sm:px-0">
                  {[ALL, ...cityNames].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCity(c)}
                      aria-pressed={city === c}
                      className={`chip ${city === c ? "chip-active" : ""}`}
                    >
                      {c === ALL ? t("dir.filter.all") : c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Row 3: category chips */}
            {allCategories.length > 0 && (
              <div className="mt-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="microlabel">{t("dir.filter.category")}</span>
                </div>
                <div className="scroll-row -mx-4 gap-1.5 px-4 sm:mx-0 sm:px-0">
                  {[ALL, ...allCategories].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      aria-pressed={category === c}
                      className={`chip chip-sm ${category === c ? "chip-active" : ""}`}
                    >
                      {c === ALL ? t("dir.filter.all") : c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Row 4: active filter summary */}
            {(q || city !== ALL || category !== ALL) && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-3">
                <span className="microlabel stat text-foreground">
                  {resultCount}
                </span>
                <span className="h-3 w-px bg-[var(--hairline)]" aria-hidden />
                {q && (
                  <button
                    onClick={() => setQ("")}
                    className="chip chip-sm chip-active gap-1"
                  >
                    {t("dir.filter.searchTerm", { q })}{" "}
                    <X className="h-3 w-3" />
                  </button>
                )}
                {city !== ALL && (
                  <button
                    onClick={() => setCity(ALL)}
                    className="chip chip-sm chip-active gap-1"
                  >
                    {city} <X className="h-3 w-3" />
                  </button>
                )}
                {category !== ALL && (
                  <button
                    onClick={() => setCategory(ALL)}
                    className="chip chip-sm chip-active gap-1"
                  >
                    {category} <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  onClick={reset}
                  className="btn btn-ghost btn-sm ml-auto text-primary"
                >
                  {t("dir.filter.clearAll")}
                </button>
              </div>
            )}

            {/* Mobile full-bleed variant closes on an editorial hairline. */}
            <div className="rule-fade -mx-4 mt-4 sm:hidden" aria-hidden />
          </div>
        )}

        {isEmptyDirectory ? (
          /* Launch state — same card pattern as the city empty state. */
          <div className="card-base relative overflow-hidden p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3">{t("dir.empty.launchTitle")}</h2>
            <p className="copy mx-auto mt-2 max-w-md">
              {t("dir.empty.launchBody")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Link to="/add-profile" className="btn btn-primary btn-sm">
                {t("dir.city.addProfile")}
              </Link>
              <Link to="/faq" className="btn btn-secondary btn-sm">
                {t("nav.faq")}
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Announce the result count on every filter/search change.
                The visible count is rendered only when a filter is active, so
                it is INSERTED on first search — and a live region inserted
                together with its content is generally not announced. This one
                is always in the DOM, so the region exists before it changes.
                The visible copy stays purely visual. */}
            <p role="status" aria-live="polite" className="sr-only">
              {resultCount}
            </p>
            <CreatorGrid className="mt-8">
              {isLoading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <CreatorCardSkeleton key={i} />
                  ))
                : filtered.map((c, i) => (
                    <CreatorCard key={c.slug} creator={c} priority={i < 4} />
                  ))}
            </CreatorGrid>

            {/* Filters/search matched nothing — only reachable with data
                behind the filters, so the reset affordance is honest here. */}
            {!isLoading && filtered.length === 0 && (
              <div className="card-base mt-8 flex flex-col items-center justify-center p-8 text-center md:p-12">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
                  <Search className="h-5 w-5 text-primary" aria-hidden />
                </div>
                <h3 className="h3">{t("dir.empty.title")}</h3>
                <p className="copy mt-2 max-w-sm">{t("dir.empty.body")}</p>
                <button onClick={reset} className="btn btn-primary btn-sm mt-5">
                  {t("dir.empty.reset")}
                </button>
              </div>
            )}
          </>
        )}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
