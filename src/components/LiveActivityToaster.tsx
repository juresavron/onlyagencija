import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, X } from "lucide-react";
import { getLiveActivity } from "@/lib/activity.functions";
import {
  agedMinutes,
  buildQueue,
  jitter,
  PACING,
  pickCard,
  relativeAge,
  type ActivityEvent,
} from "@/lib/activity-feed";
import { cdnImage } from "@/lib/cdn-image";
import { isBot } from "@/lib/analytics-client";
import { onlyFansUrl } from "@/lib/socialLinks";
import { formatPrice } from "@/lib/format";
import { trackClick, trackToast } from "@/lib/tracking";
import { markToastVisit } from "@/lib/activity-attribution";
import {
  AgeConfirmDialog,
  isAgeVerified,
  markAgeVerified,
} from "@/components/AgeGate";
import { useMessages, useT, useTenant } from "@/hooks/useTenant";
import type { MessageKey } from "@/i18n";

/**
 * Live-activity card — the small bottom-right notification on every public
 * page, promoting the network's featured creators with REAL facts only.
 *
 * Card kinds (ranked by buildQueue; only queue[0] renders):
 *   subscribed — operator-reported real subscriber count ("4 people
 *                subscribed to Lara"); persists until the operator changes it.
 *   click      — a real outbound OnlyFans click recorded anywhere on the
 *                network ("Someone headed to Lara's OnlyFans · Now"); the
 *                eyebrow says "Live", never "Live on {site}", because the
 *                click may have happened on a sibling domain.
 *   featured   — static facts only (price, free trial, verified): the calm
 *                fallback so quiet sites are not blank. No dot, no age.
 *
 * Cadence: a card ~6–11s into the page, and — only where the network features
 * more than one creator — a handover to the OTHER one ~45–75s later, at most
 * two per load. That second card is what makes both featured creators visible
 * in a visit that only ever loads one page, which is most of them; the pick
 * itself rotates on fewest-shows-today (pickCard), so nobody is shown twice
 * before everyone has been shown once. Every card enters FULL — on every
 * device and every route, since a pill carries none of the message it exists
 * to deliver — and auto-minimizes to an avatar pill after ~12s (tap to
 * re-open) so it stops occupying content space on its
 * own, but it never fully leaves without the visitor acting: × mutes for 24h
 * across tabs, a click-through closes it and suppresses that creator for 7
 * days (they saw her page; they decided) — and both of those end the handover,
 * because a visitor who has answered is not asked again. Same card at most
 * twice a day; at most 6 cards a day in total. The pulsing dot settles after
 * ~6s (WCAG 2.2.2). Never rendered for bots, during SSR, into a hidden tab, or
 * for the creator whose own profile is open (her page already sells itself —
 * there the card's job is cross-promotion or silence).
 *
 * Telemetry: an impression row when a card actually renders and a dismiss row
 * (with ms visible) on ×, both into activity_impressions — NEVER
 * creator_events, whose view/click aggregates feed trending.
 */
export function LiveActivityToaster() {
  const tenant = useTenant();

  // Route awareness via matched route ids (never the URL: public paths are
  // localized per tenant, route ids are stable). The viewed profile slug is
  // kept in a ref so the scheduler reads whatever page the visitor is on at
  // SHOW time, not at arm time.
  const routeIds = useRouterState({
    select: (s) => s.matches.map((m) => m.routeId).join(" "),
  });
  const onAdmin = ["/admin", "/advertise", "/add-profile", "/contact"].some(
    (route) => routeIds.includes(route),
  );
  const onCreatorProfile = routeIds.includes("/creator/$slug");
  const viewedSlug = useRouterState({
    select: (s) => {
      const m = s.matches.find((x) => x.routeId.includes("/creator/$slug"));
      return (m?.params as { slug?: string } | undefined)?.slug ?? null;
    },
  });
  const viewedSlugRef = useRef<string | null>(null);
  viewedSlugRef.current = viewedSlug;
  const onAdminRef = useRef(false);
  onAdminRef.current = onAdmin;

  // Arm after a small delay, client-side only. Bots, muted visitors and
  // day-capped visitors never even fetch the feed.
  //
  // Nor does the admin: this component is mounted in __root, so it lives on
  // /admin too and only opts out at render (`if (onAdmin) return null`) —
  // which is far too late. Everything above that line still ran, so the
  // operator's own admin session was fetching the feed and spending the
  // visitor day-cap on impressions for cards that were never drawn.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (onAdmin || isBot() || isMuted() || dayCount() >= PACING.dailyCap)
      return;
    const id = window.setTimeout(() => setArmed(true), PACING.fetchAfterMs);
    return () => window.clearTimeout(id);
  }, [onAdmin]);

  const { data, dataUpdatedAt } = useQuery({
    queryKey: ["live-activity", tenant.key] as const,
    queryFn: () => getLiveActivity({ data: { siteId: tenant.key } }),
    enabled: armed,
    // No polling: one card per page load means one fetch is enough.
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
  });

  const [current, setCurrent] = useState<ActivityEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [minimized, setMinimized] = useState(false);
  // Age-gate flow for the subscribe quick-action: the dialog is rendered as
  // a sibling of the card so closing the card can never yank the dialog out
  // from under the visitor mid-confirmation.
  const [ageOpen, setAgeOpen] = useState(false);
  const pendingOf = useRef<{ slug: string; url: string } | null>(null);

  // Display-lifecycle timers. Cleared only when the widget itself unmounts —
  // which is also the only thing that cancels a scheduled handover, so a
  // background refetch cannot silently drop the second creator's card.
  const showTimers = useRef<number[]>([]);
  const alive = useRef(true);
  useEffect(() => {
    // Set on MOUNT, not just cleared on unmount: a ref survives remounting,
    // so a widget that unmounted once (fast refresh, a future StrictMode, a
    // route-level remount) would come back with alive=false and never show a
    // card again — silently, since every other check still passes.
    alive.current = true;
    return () => {
      alive.current = false;
      showTimers.current.forEach((id) => window.clearTimeout(id));
      showTimers.current = [];
    };
  }, []);

  // For ms_visible on the dismiss row, and hover-deferral of auto-minimize.
  const shownAt = useRef(0);
  const hovered = useRef(false);

  // Cards shown on this page load (capped at PACING.perLoadCap) and who they
  // were about, so the handover can only ever go to a different creator.
  const shownCount = useRef(0);
  const shownSlugs = useRef<Set<string>>(new Set());
  // × or a click-through: the visitor answered, so no handover follows.
  const stopped = useRef(false);
  // Read at show time rather than closed over, so a card scheduled a minute
  // ago is still picked from the freshest feed.
  const dataRef = useRef(data);
  dataRef.current = data;

  useEffect(() => {
    if (!armed || !data || shownCount.current > 0) return;
    if (isMuted() || dayCount() >= PACING.dailyCap) return;

    let firstTimer = 0;
    const later = (fn: () => void, ms: number) =>
      showTimers.current.push(window.setTimeout(fn, ms));

    function present(best: ActivityEvent) {
      bumpDayCount();
      bumpCardDayCount(cardSignature(best));
      bumpShowCount(best.slug);
      shownSlugs.current.add(best.slug);
      shownCount.current += 1;
      trackToast(best.slug, "impression", best.kind);
      shownAt.current = Date.now();
      hovered.current = false;
      setCurrent(best);
      // Always enter FULL, everywhere, and shrink to the pill on the timer.
      //
      // A phone on a creator profile used to enter already minimized, to keep
      // it clear of the sticky subscribe CTA. But the pill is an avatar and a
      // dot — it carries none of the card's message — so on the devices most
      // of this network's traffic arrives on, the one surface that says
      // "4 people subscribed to Lara" was never actually read by anyone. It
      // was a card that only opened if the visitor happened to tap it.
      //
      // The stacking it avoided is already handled by position, not by
      // hiding: `aboveStickyCta` lifts the card 5.5rem clear of the bottom
      // edge on exactly those pages, so the two never overlap. Showing the
      // card and then getting out of the way in 12s is the same politeness
      // the rest of the network already had.
      setMinimized(false);
      later(() => setVisible(true), 40);
      const tryMinimize = () => {
        // Someone reading the card keeps it open; check again shortly.
        if (hovered.current) {
          later(tryMinimize, 4_000);
          return;
        }
        setMinimized(true);
      };
      later(tryMinimize, PACING.minimizeAfterMs);
      // Hand the corner to the other featured creator, once. show() re-runs
      // every check at fire time, so a visitor who mutes, clicks through or
      // leaves in the meantime simply never sees it.
      if (shownCount.current < PACING.perLoadCap) {
        later(
          show,
          jitter(PACING.secondDelayMinMs, PACING.secondDelayMaxMs, Math.random),
        );
      }
    }

    function show() {
      if (!alive.current || stopped.current || isMuted()) return;
      // Checked at fire time as well as at arm time: a card scheduled on a
      // public page must not surface after the operator has navigated into
      // the admin, where the widget renders nothing.
      if (onAdminRef.current) return;
      // A hidden tab shows nothing: wait for the visitor to come back.
      if (document.visibilityState === "hidden") {
        later(show, PACING.hiddenRecheckMs);
        return;
      }
      // Re-checked here, not only at arm time: the first card of this load
      // counts against the day too.
      if (dayCount() >= PACING.dailyCap) return;
      const feed = dataRef.current;
      if (!feed) return;
      // Pick at SHOW time, so the filters see the page the visitor is on
      // now, not the one they loaded 10 seconds ago.
      const best = pickCard(buildQueue(feed, PACING.queueMax), {
        viewedSlug: viewedSlugRef.current,
        ofOut: ofOutSlugs(),
        excludeSlugs: shownSlugs.current,
        showsToday: showsToday(),
        cardCount: (e) => cardDayCount(cardSignature(e)),
      });
      if (!best) return;
      // A handover fades the previous card out before the next one arrives:
      // swapping the contents in place would read as one card mutating into
      // a claim about a different woman.
      if (shownCount.current > 0) {
        setVisible(false);
        later(() => present(best), PACING.exitMs);
        return;
      }
      present(best);
    }

    firstTimer = window.setTimeout(
      show,
      jitter(PACING.firstDelayMinMs, PACING.firstDelayMaxMs, Math.random),
    );
    return () => window.clearTimeout(firstTimer);
  }, [armed, data]);

  if (onAdmin) return null;

  const close = () => {
    setVisible(false);
    window.setTimeout(() => setCurrent(null), PACING.exitMs);
  };
  const dismiss = () => {
    if (current) {
      trackToast(
        current.slug,
        "dismiss",
        current.kind,
        Date.now() - shownAt.current,
      );
    }
    stopped.current = true;
    mute();
    close();
  };
  // A click-through is a decision: close, and stop promoting that creator
  // to this visitor for a week. It ends this load's handover too — someone
  // who has just opened a creator's OnlyFans is not the person to pitch the
  // next one to.
  const consume = () => {
    stopped.current = true;
    if (current) markOfOut(current.slug);
    close();
  };
  const onAgeConfirm = () => {
    markAgeVerified();
    setAgeOpen(false);
    const p = pendingOf.current;
    pendingOf.current = null;
    if (p) {
      trackClick(p.slug, "onlyfans", "activity_toast");
      markOfOut(p.slug);
      window.open(p.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      {current && (
        <ActivityCard
          /* Remount per card: the handover must arrive with its own settling
             ping and its own age clock, not inherit the previous card's. */
          key={`${current.slug}:${current.kind}`}
          ev={current}
          fetchedAt={dataUpdatedAt}
          visible={visible}
          minimized={minimized}
          onExpand={() => setMinimized(false)}
          onHover={(h) => {
            hovered.current = h;
          }}
          aboveStickyCta={onCreatorProfile}
          onDismiss={dismiss}
          onConsume={consume}
          onAgeGate={(slug, url) => {
            pendingOf.current = { slug, url };
            setAgeOpen(true);
          }}
        />
      )}
      <AgeConfirmDialog
        open={ageOpen}
        onConfirm={onAgeConfirm}
        onCancel={() => {
          pendingOf.current = null;
          setAgeOpen(false);
        }}
      />
    </>
  );
}

function ActivityCard({
  ev,
  fetchedAt,
  visible,
  minimized,
  onExpand,
  onHover,
  aboveStickyCta,
  onDismiss,
  onConsume,
  onAgeGate,
}: {
  ev: ActivityEvent;
  /** When the feed was fetched — the card ages honestly from there. */
  fetchedAt: number;
  visible: boolean;
  minimized: boolean;
  onExpand: () => void;
  onHover: (hovered: boolean) => void;
  aboveStickyCta: boolean;
  onDismiss: () => void;
  onConsume: () => void;
  onAgeGate: (slug: string, url: string) => void;
}) {
  const tenant = useTenant();
  const t = useT();
  const messages = useMessages();

  // The age caption must keep being true while the card sits open: a card
  // that says "Now" cannot still say "Now" an hour later. A 60s tick
  // re-renders so agedMinutes/relativeAge get re-evaluated.
  const [, setAgeTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setAgeTick((n) => n + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // The pulsing dot settles to a static dot after a few seconds — endless
  // motion in the corner is what trains people to resent the widget
  // (and WCAG 2.2.2 frowns on unstoppable animation).
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setSettled(true), PACING.pingSettleMs);
    return () => window.clearTimeout(id);
  }, []);

  // Swipe-to-dismiss (right): the mobile-native way out.
  const touchX = useRef<number | null>(null);

  const ofUrl = onlyFansUrl(ev);
  const raw = messages[messageKey(ev)];
  const params: Record<string, string | number> = {
    site: tenant.name,
    ...(ev.total != null ? { count: ev.total } : {}),
  };
  const segments = raw.split("{name}");

  const age =
    ev.kind === "click" && ev.minutesAgo != null
      ? relativeAge(agedMinutes(ev.minutesAgo, fetchedAt, Date.now()))
      : null;
  const ageLabel = age ? t(`shared.activity.${age.key}`) : null;
  const place =
    ev.kind === "click" ? countryName(ev.country, tenant.locale.lang) : null;
  const verifiedLabel = ev.verified ? t("shared.activity.verified") : null;
  // click: recency · country. subscribed/featured: no time claim — just the
  // one fact we can add (verified).
  const caption = [ageLabel, place ?? verifiedLabel]
    .filter(Boolean)
    .join(" · ");

  // The CTA states the offer, not a promise. "Subscribe too" survives only on
  // the subscribed card, where prior subscriptions are the stated fact.
  const ctaLabel =
    ev.kind === "subscribed"
      ? t("shared.activity.cta")
      : ev.freeTrial || (ev.price != null && ev.price <= 0)
        ? t("shared.activity.ctaTrial")
        : ev.price != null && ev.price > 0
          ? t("shared.activity.ctaPrice", {
              price: `${formatPrice(ev.price)}${t("profile.perMonth")}`,
            })
          : t("shared.activity.ctaView");

  // Outbound OF quick-action, identical in behaviour to the profile page's
  // CTAs (makeOfHandlers): a visitor who has already confirmed 18+ on this
  // device goes straight out. The beacon fires on pointerdown so it leaves
  // before the new tab freezes JS.
  const ctaHandlers = {
    onPointerDown: () => {
      if (ofUrl && isAgeVerified()) {
        trackClick(ev.slug, "onlyfans", "activity_toast");
      }
    },
    onClick: (e: React.MouseEvent) => {
      if (!ofUrl) {
        e.preventDefault();
        return;
      }
      if (isAgeVerified()) {
        onConsume(); // pointerdown already tracked; let the anchor navigate
        return;
      }
      e.preventDefault();
      onAgeGate(ev.slug, ofUrl);
    },
  };

  const avatar = (size: string) => (
    <span
      aria-hidden
      className={`relative flex ${size} shrink-0 items-center justify-center rounded-full bg-primary/10 font-display font-semibold text-primary ring-2 ring-background`}
    >
      {ev.name.charAt(0).toUpperCase()}
      {ev.image && (
        <img
          src={cdnImage(ev.image, { w: 96, h: 96, q: 75, resize: "cover" })}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
          className="absolute inset-0 h-full w-full rounded-full object-cover"
        />
      )}
    </span>
  );

  return (
    <div
      className={`fixed right-3 z-40 sm:right-5 ${
        aboveStickyCta
          ? "bottom-[calc(5.5rem+env(safe-area-inset-bottom))] lg:bottom-6"
          : "bottom-[calc(0.75rem+env(safe-area-inset-bottom))] sm:bottom-6"
      }`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {/* Minimized: a quiet avatar pill. Still present, still one tap from
          the full card, but no longer occupying content space. */}
      <button
        type="button"
        onClick={onExpand}
        aria-label={t("shared.activity.pillAria")}
        title={t("shared.activity.pillAria")}
        className={`absolute bottom-0 right-0 rounded-full border border-[var(--hairline)] bg-card/95 p-1 shadow-[var(--shadow-2)] backdrop-blur-md transition-[transform,opacity,visibility] duration-[var(--dur-slow)] ease-[var(--ease-out)] motion-reduce:transition-none ${
          visible && minimized
            ? "visible scale-100 opacity-100"
            : "invisible scale-75 opacity-0"
        }`}
      >
        {avatar("h-10 w-10")}
        {ev.kind !== "featured" && (
          <span
            aria-hidden
            className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background"
          />
        )}
      </button>

      <div
        /* Full card. The hidden state includes `invisible` so a faded-out
           card can never swallow taps (same discipline as MobileStickyCta). */
        className={`relative w-[calc(100vw-1.5rem)] max-w-[24rem] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-card/95 shadow-[var(--shadow-3)] backdrop-blur-md transition-[transform,opacity,visibility] duration-[var(--dur-slow)] ease-[var(--ease-out)] motion-reduce:transition-none sm:w-[21.5rem] sm:hover:-translate-y-0.5 ${
          visible && !minimized
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-3 scale-[0.98] opacity-0"
        }`}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          const end = e.changedTouches[0]?.clientX;
          // Swipe right = dismiss, the gesture every mobile OS teaches.
          if (start != null && end != null && end - start > 60) onDismiss();
        }}
      >
        <Link
          to="/creator/$slug/{-$src}"
          params={{ slug: ev.slug, src: undefined }}
          onClick={() => {
            trackClick(ev.slug, "profile", "activity_toast");
            // Leave the note that lets the profile page's own subscribe CTA
            // report this banner as the assist — otherwise the conversion
            // the widget exists to produce is attributed to nothing.
            markToastVisit(ev.slug);
            onConsume();
          }}
          className={`flex items-center gap-2.5 p-3 pr-11 sm:gap-3 sm:p-3.5 sm:pr-12 ${
            ofUrl ? "pb-0 sm:pb-0" : ""
          }`}
        >
          {avatar("h-10 w-10 sm:h-11 sm:w-11")}
          <span className="min-w-0">
            <span className="flex items-center gap-1.5">
              {ev.kind !== "featured" && (
                <span aria-hidden className="relative flex h-1.5 w-1.5">
                  {/* The ping runs briefly, then rests — a heartbeat, not a
                      strobe. Featured cards get no dot at all: they claim no
                      liveness. */}
                  {!settled && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                  )}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
              )}
              <span className="microlabel">{t(eyebrowKey(ev))}</span>
            </span>
            <span className="mt-1 block text-[13px] leading-snug text-foreground sm:text-sm">
              {segments.map((seg, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && <span className="font-semibold">{ev.name}</span>}
                  {fill(seg, params)}
                </Fragment>
              ))}
            </span>
            {caption && <span className="caption mt-0.5 block">{caption}</span>}
          </span>
        </Link>

        {/* Quick-action to the creator's OnlyFans, stating the real offer. */}
        {ofUrl && (
          <div className="px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-3.5">
            <a
              href={ofUrl}
              target="_blank"
              rel="noopener noreferrer nofollow ugc"
              {...ctaHandlers}
              className="btn btn-primary btn-sm btn-block rounded-full shadow-[var(--shadow-cta)]"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="arrow-nudge h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        )}

        {/* 44px effective hit target (WCAG 2.5.5); the visual affordance
            stays small via the inner hover circle. */}
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t("shared.activity.dismiss")}
          title={t("shared.activity.dismiss")}
          className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-[var(--dur-fast)] hover:bg-muted">
            <X className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </div>
  );
}

/** No plural machinery in the catalogs — one string each, chosen here. */
function messageKey(ev: ActivityEvent): MessageKey {
  if (ev.kind === "subscribed") {
    return (ev.total ?? 0) === 1
      ? "shared.activity.subscribedOne"
      : "shared.activity.subscribedMany";
  }
  if (ev.kind === "featured") return "shared.activity.featuredMsg";
  return "shared.activity.openedOf";
}

/**
 * Eyebrow per kind. "Live" is reserved for the click card — the one backed by
 * a timestamped event. The subscribed card is labeled for what it is, and the
 * featured card admits to being editorial.
 */
function eyebrowKey(ev: ActivityEvent): MessageKey {
  if (ev.kind === "subscribed") return "shared.activity.eyebrowSubs";
  if (ev.kind === "featured") return "shared.activity.eyebrowFeatured";
  return "shared.activity.eyebrow";
}

function fill(template: string, params: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (m, p) =>
    p in params ? String(params[p]) : m,
  );
}

/**
 * Visitor country code → name in the TENANT's language via Intl.DisplayNames
 * (the events store ISO codes only). Returns null when unsupported or when
 * the runtime can only echo the code back — the caption simply omits it.
 */
function countryName(code: string | null, lang: string): string | null {
  if (!code) return null;
  try {
    const name = new Intl.DisplayNames([lang], { type: "region" }).of(
      code.toUpperCase(),
    );
    return name && name !== code.toUpperCase() ? name : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Politeness state — localStorage, so a dismissal or a click-through is
// honored across tabs and page loads, not just inside one tab's session.
// (sessionStorage is per-tab: a visitor who dismissed the card and opened a
// link in a new tab used to meet it again immediately.) Domains are separate
// origins in production, so no tenant prefix is needed; every accessor is
// try/catch'd for private modes.
// ---------------------------------------------------------------------------
const MUTE_KEY = "ow-act-mute"; // expiry timestamp
const DAY_KEY = "ow-act-day"; // {d: 'YYYY-MM-DD', n: number}
const CARD_KEY = "ow-act-cards"; // {d: 'YYYY-MM-DD', m: {sig: count}}
const SEEN_KEY = "ow-act-seen"; // {d: 'YYYY-MM-DD', m: {slug: count}}
const OUT_KEY = "ow-act-out"; // {slug: expiry timestamp}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}
function lsGet<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function lsSet(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* noop */
  }
}

function isMuted(): boolean {
  const exp = lsGet<number>(MUTE_KEY);
  return typeof exp === "number" && exp > Date.now();
}
function mute() {
  lsSet(MUTE_KEY, Date.now() + PACING.muteTtlMs);
}

function dayCount(): number {
  const rec = lsGet<{ d: string; n: number }>(DAY_KEY);
  return rec && rec.d === today() ? rec.n : 0;
}
function bumpDayCount() {
  lsSet(DAY_KEY, { d: today(), n: dayCount() + 1 });
}

/** Same creator+kind+age-bucket = the same card in the visitor's eyes. */
function cardSignature(e: ActivityEvent): string {
  const bucket = e.minutesAgo != null ? relativeAge(e.minutesAgo).key : "-";
  return `${e.slug}:${e.kind}:${bucket}:${e.total ?? ""}`;
}
function cardDayCount(sig: string): number {
  const rec = lsGet<{ d: string; m: Record<string, number> }>(CARD_KEY);
  return rec && rec.d === today() ? (rec.m[sig] ?? 0) : 0;
}
function bumpCardDayCount(sig: string) {
  const rec = lsGet<{ d: string; m: Record<string, number> }>(CARD_KEY);
  const m = rec && rec.d === today() ? rec.m : {};
  m[sig] = (m[sig] ?? 0) + 1;
  lsSet(CARD_KEY, { d: today(), m });
}

/**
 * Cards each creator has already had today, which is what makes the corner
 * rotate: pickCard prefers whoever is lowest here, so the second creator is
 * not queued behind the first one's daily allowance.
 *
 * Per day and in localStorage rather than per tab in sessionStorage, for the
 * same reason as everything else in this block — a visitor with two tabs open
 * is one person, and rotation that resets per tab would show them the same
 * creator in both.
 */
function showsToday(): Map<string, number> {
  const rec = lsGet<{ d: string; m: Record<string, number> }>(SEEN_KEY);
  return new Map(Object.entries(rec && rec.d === today() ? rec.m : {}));
}
function bumpShowCount(slug: string) {
  const rec = lsGet<{ d: string; m: Record<string, number> }>(SEEN_KEY);
  const m = rec && rec.d === today() ? rec.m : {};
  m[slug] = (m[slug] ?? 0) + 1;
  lsSet(SEEN_KEY, { d: today(), m });
}

/** Creators this visitor already clicked through to — promotion done. */
function ofOutSlugs(): Set<string> {
  const rec = lsGet<Record<string, number>>(OUT_KEY) ?? {};
  const now = Date.now();
  return new Set(Object.keys(rec).filter((slug) => rec[slug] > now));
}
function markOfOut(slug: string) {
  const rec = lsGet<Record<string, number>>(OUT_KEY) ?? {};
  const now = Date.now();
  for (const k of Object.keys(rec)) if (rec[k] <= now) delete rec[k];
  rec[slug] = now + PACING.ofOutTtlMs;
  lsSet(OUT_KEY, rec);
}
