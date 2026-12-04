import { useEffect, useRef, useState } from "react";
import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router";
import { ArrowUpRight, Lock } from "lucide-react";
import { trackView, trackClick } from "@/lib/tracking";
import { toastAssist } from "@/lib/activity-attribution";
import { pinSource } from "@/lib/analytics-client";
import { resolveSourceCode, isValidSourceCode } from "@/lib/source-codes";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  AgeConfirmDialog,
  isAgeVerified,
  markAgeVerified,
} from "@/components/AgeGate";
import {
  useCreators,
  creatorsQueryOptions,
  useSimilarCreators,
  similarCreatorsQueryOptions,
} from "@/lib/useCreators";
import {
  breadcrumbSchema,
  canonical,
  jsonLd,
  profilePageSchema,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
} from "@/lib/seo";
import { cityDisplay, isUndisclosedCity } from "@/lib/locative";
import { getCreatorPage } from "@/lib/creators.functions";
import { profileSearchName } from "@/lib/profile-search-name";
import {
  creatorFactEvidence,
  hasCreatorEvidence,
} from "@/lib/creator-evidence";
import {
  onlyFansUrl,
  instagramUrl,
  tiktokUrl,
  telegramUrl,
} from "@/lib/socialLinks";
import { cdnImage, cdnSrcSet } from "@/lib/cdn-image";
import {
  formatJoined,
  formatPrice,
  languageFlag,
  joinedYear,
} from "@/lib/format";
import { type Creator, isUndisclosedStat } from "@/lib/creators";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { CategoryChips } from "@/components/creator/CategoryChips";
import { CreatorHero } from "@/components/creator/CreatorHero";
import { CreatorIdentityMobile } from "@/components/creator/CreatorIdentityMobile";
import { CreatorBio } from "@/components/creator/CreatorBio";
import { SimilarCreators } from "@/components/creator/SimilarCreators";
import { MobileStickyCta } from "@/components/creator/MobileStickyCta";

export const Route = createFileRoute("/creator/$slug/{-$src}")({
  loader: async ({ params, context }) => {
    // Strip invalid source suffixes (typos / malicious URLs) → canonical /creator/$slug.
    if (params.src && !isValidSourceCode(params.src)) {
      throw redirect({
        to: "/creator/$slug/{-$src}",
        params: { slug: params.slug, src: undefined },
        statusCode: 301,
      });
    }

    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const page = await getCreatorPage({
      data: { slug: params.slug, siteId: tenant.key },
    });
    const creators = page.creators;
    const meta = { meta: page.meta };
    context.queryClient.setQueryData(
      creatorsQueryOptions(tenant.key).queryKey,
      creators,
    );
    context.queryClient.setQueryData(
      similarCreatorsQueryOptions(tenant.key, params.slug).queryKey,
      page.similar,
    );

    // Legacy redirect: old slugs were "{name}-{citySlug}". If the slug isn't
    // found and ends with a known city slug, strip it and redirect.
    if (!meta?.meta) {
      const citySlugs = new Set(
        (creators ?? []).map((c) => c.citySlug).filter(Boolean),
      );
      for (const cs of citySlugs) {
        const suffix = `-${cs}`;
        if (
          params.slug.endsWith(suffix) &&
          params.slug.length > suffix.length
        ) {
          const stripped = params.slug.slice(0, -suffix.length);
          if ((creators ?? []).some((c) => c.slug === stripped)) {
            throw redirect({
              to: "/creator/$slug/{-$src}",
              params: { slug: stripped, src: params.src },
              statusCode: 301,
            });
          }
        }
      }
      // Slug matches no visible creator and no legacy pattern → hard 404.
      // Without this the page rendered at HTTP 200 with an indexable head,
      // an unbounded crawlable soft-404 space (mirrors the city route guard).
      throw notFound();
    }

    return { ...meta, seoName: profileSearchName(meta.meta, creators ?? []) };
  },
  head: ({ match, params, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const slug = params?.slug ?? "";
    const url = canonical(t, `/creator/${slug}`);
    const meta = loaderData?.meta;
    const name = meta?.name || slug;
    const searchName = loaderData?.seoName || name;
    // Only an actual recorded city belongs in the city-specific metadata;
    // an undisclosed location uses the neutral localized variant.
    const hasCity = !!meta?.city && !isUndisclosedCity(meta.city);
    const city = hasCity ? cityDisplay(t, meta?.city ?? "") : "";
    const locationCheck = meta
      ? creatorFactEvidence(meta, "location")
      : undefined;
    // A recorded city is useful navigation. A PostalAddress additionally
    // asserts residence in this tenant's country, which needs its own check.
    const hasAddress =
      hasCity &&
      locationCheck?.countryBasis === "residency" &&
      locationCheck.countryCode === t.addressCountry;
    const title = city
      ? msg(m, "profile.metaTitle.withCity", {
          ...tp,
          name: searchName,
          city,
          site: t.name,
        })
      : msg(m, "profile.metaTitle.noCity", {
          ...tp,
          name: searchName,
          site: t.name,
        });
    const fallbackDesc = city
      ? msg(m, "profile.metaDesc.withCity", {
          ...tp,
          name: searchName,
          city,
          site: t.name,
        })
      : msg(m, "profile.metaDesc.noCity", {
          ...tp,
          name: searchName,
          site: t.name,
        });
    // Imported bios have no recorded copy locale. Use the localized catalog
    // for search metadata rather than silently overriding it with English.
    const desc = fallbackDesc;
    const image = meta?.cover || meta?.image;
    // Clean profile URLs are INDEXABLE — they are the long-tail ranking
    // surface ("{name} onlyfans") and the authority feeders for city pages,
    // and the sitemap enumerates them with real lastmod. Source-tracking
    // variants (/creator/$slug/$src) stay noindexed; their canonical already
    // points at the clean URL. Shared constants so this override can never
    // silently weaken the root directive again (it used to drop
    // max-snippet:-1).
    const robots = params?.src ? ROBOTS_NOINDEX : ROBOTS_INDEX;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "robots", content: robots },
        { name: "googlebot", content: robots },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "profile" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        ...(image
          ? [
              // Cropped to a real 1200x630, NOT just width-1200. __root emits
              // og:image:width/height beside its own card and head dedup keys
              // on the attribute, so overriding only og:image left the root's
              // 1200x630 attached to an image of unknown aspect — a wrong
              // placeholder box in Facebook/LinkedIn previews. Matching the
              // declared box is what makes those two tags honest.
              {
                property: "og:image",
                content: cdnImage(image, {
                  w: 1200,
                  h: 630,
                  q: 75,
                  resize: "cover",
                }),
              },
              {
                property: "og:image:alt",
                content: `${name} — ${t.name}`,
              },
              {
                name: "twitter:image",
                content: cdnImage(image, {
                  w: 1200,
                  h: 630,
                  q: 75,
                  resize: "cover",
                }),
              },
            ]
          : []),
      ],
      links: [
        { rel: "canonical", href: url },
        // Preload the actual LCP hero: cover if present (matches the rendered
        // <img> srcSet/sizes so the browser picks the right candidate), else
        // the blurred fallback that is rendered when there's no cover.
        ...(meta?.cover
          ? [
              {
                rel: "preload",
                as: "image",
                href: cdnImage(meta.cover, { w: 1600, q: 70 }),
                imagesrcset: cdnSrcSet(meta.cover, [800, 1200, 1600]),
                imagesizes: "(min-width: 640px) 1152px, 100vw",
              },
            ]
          : // No cover: the hero renders only a blurred decorative backdrop,
            // and the real above-fold content is the avatar/name block — so
            // there is nothing here worth preloading (it used to preload a
            // 1200px image purely to blur it).
            []),
      ],
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            // City crumb only with a real registered slug — the old
            // lowercased-name fallback emitted invalid URLs ("/city/novi
            // sad") pointing at 404s (mirrors the visible breadcrumb guard).
            ...(hasCity && meta?.city_slug
              ? [
                  {
                    name: city,
                    url: canonical(t, `/city/${meta.city_slug}`),
                  },
                ]
              : []),
            { name, url },
          ]),
        ),
        jsonLd(
          profilePageSchema(t, {
            url,
            dateCreated: meta?.created_at ?? undefined,
            dateModified: meta?.updated_at ?? undefined,
            person: {
              name,
              url,
              handle: meta?.handle || undefined,
              image: image || undefined,
              description: desc,
              // Raw nominative city for PostalAddress — cityDisplay returns
              // declined prose forms once the per-language declension tables
              // populate, which would corrupt the structured field.
              city: hasAddress ? meta?.city?.trim() : undefined,
              // sameAs links the profile to the creator's real external
              // accounts — the strongest signal that this page is ABOUT that
              // person, feeding the "{name} onlyfans" query.
              sameAs: [
                onlyFansUrl({
                  profileUrl: meta?.profile_url,
                  handle: meta?.handle,
                }),
                instagramUrl(meta?.instagram),
                tiktokUrl(meta?.tiktok),
                telegramUrl(meta?.telegram),
              ].filter((u): u is string => !!u),
              // External OnlyFans counters remain labeled in the page. The
              // ProfilePage feature only accepts interactions on this site.
              // The subscription the price card renders, stated as an Offer
              // so the product snippet is earned by markup instead of being
              // inferred from the rendered price on the sites Google happens
              // to infer it for. Omitted when the row carries no price at
              // all — an Offer is a claim about a real purchase.
              offer:
                meta &&
                typeof meta.price === "number" &&
                hasCreatorEvidence(meta, "price")
                  ? {
                      price: meta.price,
                      priceFull: meta.price_full,
                      free: !meta.free_trial && meta.price <= 0,
                    }
                  : undefined,
            },
          }),
        ),
      ],
    };
  },
  component: CreatorPage,
  notFoundComponent: CreatorNotFound,
});

function CreatorNotFound() {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-32 text-center"
      >
        <h1 className="h1">{t("profile.notFound")}</h1>
        <Link to="/" className="btn btn-secondary btn-sm mt-6">
          {t("dir.backHome")}
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function CreatorPage() {
  const t = useT();
  const tenant = useTenant();
  const { slug, src } = Route.useParams();
  const { data: creators = [], isLoading } = useCreators();
  const creator = creators.find((c) => c.slug === slug);
  // Server-selected (managed creators lead — the placement key stays on the
  // server; see getSimilarCreators). Prefetched by the loader, so this is a
  // cache read during SSR and initial hydration.
  const { data: similarData } = useSimilarCreators(slug);

  // Fire exactly one view per (slug) per mount. Depending on the creator
  // OBJECT would re-fire on react-query's focus refetch (new identity, same
  // data); depend on the stable slug primitive and guard with a ref so a
  // refetch/refocus can't double-count a view.
  const lastTrackedSlug = useRef<string | null>(null);
  const creatorSlug = creator?.slug;
  useEffect(() => {
    if (!creatorSlug) return;
    const resolved = resolveSourceCode(src);
    if (resolved) pinSource(resolved);
    if (lastTrackedSlug.current === creatorSlug) return;
    lastTrackedSlug.current = creatorSlug;
    trackView(creatorSlug);
  }, [creatorSlug, src]);

  // Floating mobile CTA: only after user scrolls past the hero, and hide when
  // the in-card primary CTA is on screen.
  const primaryCtaRef = useRef<HTMLAnchorElement | null>(null);
  const [primaryCtaVisible, setPrimaryCtaVisible] = useState(false);
  useEffect(() => {
    const el = primaryCtaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setPrimaryCtaVisible(entry.isIntersecting),
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [creator]);

  // Share button state
  const [copied, setCopied] = useState(false);
  // Age-gate dialog state (declared before the not-found early return so the
  // hook order is unconditional — required by the Rules of Hooks).
  const [ageDialogOpen, setAgeDialogOpen] = useState(false);
  const [ageDialogPlacement, setAgeDialogPlacement] = useState<
    "hero_cta" | "sticky_cta" | "cover"
  >("hero_cta");
  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const title = creator ? `${creator.name} — ${tenant.name}` : tenant.name;
    if (creator) trackClick(creator.slug, "share", "cover");
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* user cancelled — fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  }

  if (!creator) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-xl px-4 py-32 text-center">
          {isLoading ? (
            <div className="text-muted-foreground">{t("profile.loading")}</div>
          ) : (
            <>
              <h1 className="h1">{t("profile.notFound")}</h1>
              <Link to="/" className="btn btn-secondary btn-sm mt-6">
                {t("dir.backHome")}
              </Link>
            </>
          )}
        </div>
        <SiteFooter />
      </div>
    );
  }

  const visibleCategories = creator.categories.slice(0, 4);
  const extraCategories = creator.categories.length - visibleCategories.length;
  const similar = similarData?.similar ?? [];
  const similarIsFallback = similarData?.isFallback ?? false;

  const ofUrl = onlyFansUrl(creator);
  const cityLabel = cityDisplay(tenant, creator.city);
  // A zero-price subscription reads as "Free", not "$0.00" — independent of
  // the free_trial flag (which drives the trial vs. subscription sub-label).
  const isFree = !creator.freeTrial && creator.price <= 0;
  const priceLabel = creator.freeTrial
    ? t("profile.trialLabel")
    : isFree
      ? t("profile.free")
      : `${formatPrice(creator.price)}${t("profile.perMonth")}`;
  const ctaLabel = isFree
    ? t("profile.cta.free")
    : t("profile.cta.withPrice", { price: priceLabel });
  const joinedHuman = formatJoined(creator.joined, tenant.locale.lang);
  const joinedYearLabel = joinedYear(creator.joined);

  const openExternal = (
    placement: "hero_cta" | "sticky_cta" | "cover" | "age_gate" = "hero_cta",
  ) => {
    if (!ofUrl) return;
    trackClick(creator.slug, "onlyfans", placement, toastAssist(creator.slug));
    if (typeof window !== "undefined") {
      window.open(ofUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Outbound OF anchor handler. Fire on pointerdown so the beacon leaves
  // the page BEFORE Instagram/TikTok's webview freezes JS for the new tab.
  // Returns a stable handler bound to a placement.
  const makeOfHandlers = (placement: "hero_cta" | "sticky_cta" | "cover") => ({
    onPointerDown: () => {
      if (!ofUrl || !isAgeVerified()) return;
      // The live-activity banner gets the assist when it is what sent this
      // visitor here; placement stays the CTA she actually pressed.
      trackClick(
        creator.slug,
        "onlyfans",
        placement,
        toastAssist(creator.slug),
      );
    },
    onClick: (e: React.MouseEvent) => {
      if (!ofUrl) {
        e.preventDefault();
        return;
      }
      if (isAgeVerified()) return; // pointerdown already tracked, let anchor navigate
      e.preventDefault();
      // Remember which surface opened the dialog — a first-time visitor's
      // click must attribute to its REAL placement, not a flat "age_gate"
      // (that erased CTA-placement analytics for the entire new-visitor
      // segment, the one whose behaviour matters most).
      setAgeDialogPlacement(placement);
      setAgeDialogOpen(true);
    },
  });

  const heroOfHandlers = makeOfHandlers("hero_cta");
  const stickyOfHandlers = makeOfHandlers("sticky_cta");
  const coverOfHandlers = makeOfHandlers("cover");

  const onAgeConfirm = () => {
    markAgeVerified();
    setAgeDialogOpen(false);
    openExternal(ageDialogPlacement);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Breadcrumb — above cover; hidden on mobile to save vertical space */}
      <div className="mx-auto hidden max-w-6xl px-4 pt-2 sm:block sm:px-6">
        <nav
          aria-label={t("profile.breadcrumbAria")}
          className="caption inline-flex max-w-full items-center gap-1.5 overflow-hidden"
        >
          <Link
            to="/"
            className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("nav.home")}
          </Link>
          <span aria-hidden className="shrink-0 text-muted-foreground/40">
            /
          </span>
          {creator.citySlug && (
            <>
              <Link
                to="/city/$city"
                params={{ city: creator.citySlug }}
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              >
                {cityLabel}
              </Link>
              <span aria-hidden className="shrink-0 text-muted-foreground/40">
                /
              </span>
            </>
          )}
          <span
            aria-current="page"
            className="truncate font-medium text-foreground"
          >
            {creator.name}
          </span>
        </nav>
      </div>

      {/* <main> opens HERE, not after the identity block: CreatorHero's own
          root is a plain <div>, so the profile H1, avatar, share button and
          social pills were in no landmark at all. */}
      <main id="main">
        {/* HERO — cover */}
        <CreatorHero
          creator={creator}
          copied={copied}
          onShare={handleShare}
          coverOfHandlers={coverOfHandlers}
          joinedHuman={joinedHuman}
          joinedYear={joinedYearLabel}
        />

        {/* Identity — mobile only, sits under cover */}
        <CreatorIdentityMobile
          creator={creator}
          joinedHuman={joinedHuman}
          joinedYear={joinedYearLabel}
          categories={visibleCategories}
          extraCategories={extraCategories}
        />

        <div className="mx-auto max-w-6xl px-4 pb-28 sm:px-6 lg:pb-24">
          {/* Categories — sm+ row (mobile renders chips inline above) */}
          {visibleCategories.length > 0 && (
            <CategoryChips
              categories={visibleCategories}
              extra={extraCategories}
              className="mt-6 hidden sm:flex"
            />
          )}

          {/* Bio + Subscribe */}
          <section className="mt-5 grid grid-cols-1 gap-8 sm:mt-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            {/* On mobile, render the price card BEFORE the bio for conversion */}
            <aside className="order-1 lg:hidden">
              <PriceCard
                creator={creator}
                ofUrl={ofUrl}
                ctaLabel={ctaLabel}
                ofHandlers={heroOfHandlers}
                ctaRef={primaryCtaRef}
                compact
              />
            </aside>

            <CreatorBio
              creator={creator}
              cityLabel={cityLabel}
              joinedHuman={joinedHuman}
            />

            <aside className="order-3 hidden lg:sticky lg:top-20 lg:block">
              <PriceCard
                creator={creator}
                ofUrl={ofUrl}
                ctaLabel={ctaLabel}
                ofHandlers={heroOfHandlers}
              />
            </aside>
          </section>

          {/* Similar */}
          {similar.length > 0 && (
            <SimilarCreators
              similar={similar}
              similarIsFallback={similarIsFallback}
              cityLabel={cityLabel}
            />
          )}
        </div>
      </main>

      {/* Mobile floating CTA — only after scrolling past the hero, hidden when in-card CTA is visible */}
      <MobileStickyCta
        ofUrl={ofUrl}
        ctaLabel={ctaLabel}
        ofHandlers={stickyOfHandlers}
        primaryCtaVisible={primaryCtaVisible}
      />

      {/* Bottom clearance below lg: the fixed sticky CTA otherwise sits on
          top of the footer's back-to-top button and copyright line at the
          end of the page. */}
      <div className="pb-24 lg:pb-0">
        <SiteFooter />
      </div>

      <AgeConfirmDialog
        open={ageDialogOpen}
        onConfirm={onAgeConfirm}
        onCancel={() => setAgeDialogOpen(false)}
      />
    </div>
  );
}

function PriceCard({
  creator,
  ofUrl,
  ctaLabel,
  ofHandlers,
  ctaRef,
  compact = false,
}: {
  creator: Creator;
  ofUrl: string | null;
  ctaLabel: string;
  ofHandlers: {
    onClick: (e: React.MouseEvent) => void;
    onPointerDown: () => void;
  };
  ctaRef?: React.Ref<HTMLAnchorElement>;
  compact?: boolean;
}) {
  const t = useT();
  const tenant = useTenant();
  const joinedHuman = formatJoined(creator.joined, tenant.locale.lang);
  const priceCheck = creatorFactEvidence(creator, "price");
  const priceCheckedDate = priceCheck
    ? new Intl.DateTimeFormat(tenant.locale.intl, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: tenant.timezone,
      }).format(new Date(priceCheck.checkedAt))
    : null;
  return (
    <div
      className={`card-base shadow-[var(--shadow-1)] ${compact ? "p-6 sm:p-7" : "p-7"}`}
    >
      <div className="microlabel">
        {creator.freeTrial
          ? t("profile.trialLabel")
          : t("profile.subscriptionLabel")}
      </div>

      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        {creator.freeTrial || creator.price <= 0 ? (
          <span className="font-display text-[40px] font-semibold leading-none tracking-tight text-foreground">
            {t(creator.freeTrial ? "profile.trialLabel" : "profile.free")}
            {creator.freeTrial && creator.price > 0 && (
              <span className="mt-2 block text-sm font-normal">
                {formatPrice(creator.price)}
                {t("profile.perMonth")}
              </span>
            )}
          </span>
        ) : (
          <>
            <span className="stat font-display text-[40px] font-semibold leading-none tracking-tight text-foreground">
              {formatPrice(creator.price)}
            </span>
            <span className="text-sm text-muted-foreground">
              {t("profile.perMonth")}
            </span>
            {/* Regular price stated plainly — no "−38%" chip. Discount-percent
                badges are shop vocabulary; the two prices side by side carry
                the same fact without the sales pitch. */}
            {priceCheck &&
              creator.priceFull &&
              creator.priceFull > creator.price && (
                <span className="caption stat ml-auto line-through">
                  {formatPrice(creator.priceFull)}
                </span>
              )}
          </>
        )}
      </div>

      <p className="caption mt-3">
        {priceCheck && priceCheckedDate ? (
          <>
            <time dateTime={priceCheck.checkedAt}>
              {t("profile.fact.checkedOn", { date: priceCheckedDate })}
            </time>{" "}
            <a
              href={priceCheck.sourceUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline underline-offset-2"
            >
              {t("profile.fact.source")}
            </a>
          </>
        ) : (
          t("profile.price.recordedNotice")
        )}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--hairline)] pt-4 text-sm sm:mt-6 sm:pt-5">
        {/* Subscribers always show: a real count when disclosed, else a
            localized "Undisclosed" (OnlyFans hides subscriber counts for many
            creators). Other undisclosed counts (empty string) still drop their
            cell and the grid reflows. */}
        <div className="rounded-lg bg-muted px-3 py-2.5">
          <dt className="microlabel">{t("profile.stats.subscribers")}</dt>
          <dd className="stat mt-0.5 font-semibold text-foreground">
            {isUndisclosedStat(creator.subscribers)
              ? t("profile.stats.undisclosed")
              : creator.subscribers}
          </dd>
        </div>
        {creator.likes !== "" && (
          <div className="rounded-lg bg-muted px-3 py-2.5">
            <dt className="microlabel">{t("profile.stats.likes")}</dt>
            <dd className="stat mt-0.5 font-semibold text-foreground">
              {creator.likes}
            </dd>
          </div>
        )}
        {creator.posts > 0 && (
          <div className="rounded-lg bg-muted px-3 py-2.5">
            <dt className="microlabel">{t("profile.stats.posts")}</dt>
            <dd className="stat mt-0.5 font-semibold text-foreground">
              {creator.posts.toLocaleString(tenant.locale.lang)}
            </dd>
          </div>
        )}
        {creator.media > 0 && (
          <div className="rounded-lg bg-muted px-3 py-2.5">
            <dt className="microlabel">{t("profile.stats.media")}</dt>
            <dd className="stat mt-0.5 font-semibold text-foreground">
              {creator.media.toLocaleString(tenant.locale.lang)}
            </dd>
          </div>
        )}
        {creator.responseTime && (
          <div className="rounded-lg bg-muted px-3 py-2.5">
            <dt className="microlabel">{t("profile.stats.response")}</dt>
            <dd className="stat mt-0.5 font-semibold text-foreground">
              {creator.responseTime}
            </dd>
          </div>
        )}
        {creator.languages.length > 0 && (
          <div className="col-span-2 rounded-lg bg-muted px-3 py-2.5">
            <dt className="microlabel">{t("profile.stats.languages")}</dt>
            <dd className="mt-0.5 font-semibold text-foreground">
              {creator.languages.map((l: string, i: number) => (
                <span key={l}>
                  {i > 0 && ", "}
                  <span className="mr-1" aria-hidden>
                    {languageFlag(l)}
                  </span>
                  {l}
                </span>
              ))}
            </dd>
          </div>
        )}
        <div className="rounded-lg bg-muted px-3 py-2.5">
          <dt className="microlabel">{t("profile.stats.activeSince")}</dt>
          <dd
            className="stat mt-0.5 font-semibold text-foreground"
            title={joinedHuman}
          >
            {joinedYear(creator.joined)}
          </dd>
        </div>
      </dl>

      {ofUrl ? (
        <a
          ref={ctaRef}
          href={ofUrl}
          target="_blank"
          rel="noopener noreferrer nofollow ugc"
          {...ofHandlers}
          className="btn btn-primary btn-lg btn-block mt-5 shadow-[var(--shadow-cta)] sm:mt-6"
        >
          <span className="min-w-0 whitespace-normal text-center leading-snug">
            {ctaLabel}
          </span>
          <ArrowUpRight className="arrow-nudge h-4 w-4 shrink-0" />
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          title={t("profile.linkSoon")}
          className="btn btn-primary btn-lg btn-block mt-5 cursor-not-allowed whitespace-normal text-center leading-snug opacity-60 sm:mt-6"
        >
          {t("profile.linkSoon")}
        </button>
      )}

      <p className="caption mt-3 flex items-center justify-center gap-1.5">
        <Lock className="h-3 w-3 shrink-0" />
        <span>{t("profile.external")}</span>
      </p>
    </div>
  );
}
