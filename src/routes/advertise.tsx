import type { Database } from "@/integrations/supabase/types";
import { useSessionDraft } from "@/hooks/useSessionDraft";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  Star,
  User,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ROBOTS_NOINDEX, canonical } from "@/lib/seo";
import { getMessages, msg, type MessageKey } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { useCategories, useLanguages } from "@/lib/useTaxonomies";
import { DEV_TENANT, TENANTS, type SiteConfig } from "@/tenants";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FormField } from "@/components/FormField";
import { ImageUpload } from "@/components/ImageUpload";
import { isReachableMessenger } from "@/lib/messenger";

/**
 * /advertise — the promotion funnel: creators and agencies buy placement on
 * the network. Select type → choose package → order details → profile → done.
 *
 * LOCALIZED like every consumer page (advertise.* in all 18 catalogs): the
 * buyers are the same local creators the tenant sites address in their own
 * language, and an English sales pitch on a Croatian site read as foreign.
 * Package NAMES (Starter/Professional/Elite) stay untranslated on purpose —
 * they are product tier labels, and promo_orders records their keys.
 *
 * STILL NOINDEXED on every domain: same-language clusters (de/at/ch, gb/ie,
 * es/mx…) would still publish near-identical pages, and a checkout funnel
 * earns nothing from crawlers anyway. Reachable by link (header, footer),
 * invisible to bots.
 *
 * WHAT IS SOLD, ON PURPOSE: placement the network actually controls —
 * featured listing on chosen country sites, the live-activity promotion card,
 * priority in the Best ranking, per-country profile copy, and a real traffic
 * report from creator_events. NO "rank #1 on Google" or subscriber-count
 * promises: those depend on Google and on the creator's content, and selling
 * outcomes we do not control is both a refund war and a UCPD problem. Every
 * bullet below must stay something the operator can deliver by flipping
 * switches that already exist in /admin.
 *
 * v1 checkout is order + invoice: the order lands in promo_orders (rate-
 * limited public insert, same trigger as the contact form), the operator
 * sends payment instructions by email and tracks status in /admin/orders.
 * A payment processor can replace the invoice step without touching the
 * funnel or the table.
 *
 * THE PROFILE STEP exists because the placement cannot go live without a
 * profile, and every field on it used to be chased by email AFTER the money
 * arrived — with the buyer already paid and waiting. Photos are the worst of
 * it, so they are uploaded here through the same cropper the admin uses:
 * cropped to the profile/cover aspect and re-encoded to webp in the browser,
 * landing in storage at exactly the dimensions a creator row wants. Only what
 * the operator genuinely cannot look up is required; everything visible on a
 * public OnlyFans page is offered but optional, because a required field the
 * buyer has to go hunting for is a funnel that gets abandoned.
 */

// Operator-editable list prices (EUR). price is what promo_orders records.
// name is the untranslated tier label; tagline/includes are catalog keys.
const PACKAGES: readonly {
  key: "starter" | "professional" | "elite";
  name: string;
  price: number;
  highlight: boolean;
  tagline: MessageKey;
  includes: readonly MessageKey[];
}[] = [
  {
    key: "starter",
    name: "Starter",
    price: 99,
    highlight: false,
    tagline: "advertise.pkg.starter.tagline",
    includes: [
      "advertise.pkg.starter.i1",
      "advertise.pkg.starter.i2",
      "advertise.pkg.starter.i3",
      "advertise.pkg.starter.i4",
    ],
  },
  {
    key: "professional",
    name: "Professional",
    price: 349,
    highlight: true,
    tagline: "advertise.pkg.professional.tagline",
    includes: [
      "advertise.pkg.professional.i1",
      "advertise.pkg.professional.i2",
      "advertise.pkg.professional.i3",
      "advertise.pkg.professional.i4",
      "advertise.pkg.professional.i5",
    ],
  },
  {
    key: "elite",
    name: "Elite",
    price: 999,
    highlight: false,
    tagline: "advertise.pkg.elite.tagline",
    includes: [
      "advertise.pkg.elite.i1",
      "advertise.pkg.elite.i2",
      "advertise.pkg.elite.i3",
      "advertise.pkg.elite.i4",
      "advertise.pkg.elite.i5",
    ],
  },
];

const AGENCY_FROM = 499;

type BuyerType = "solo" | "agency";
type PackageKey = (typeof PACKAGES)[number]["key"] | "agency";
type StepId = "type" | "package" | "details" | "profile" | "done";

/**
 * The steps a given buyer walks, in order. Agencies skip BOTH the package step
 * (their scope is custom by definition) and the profile step (they are placing
 * a roster, not one creator — those profiles get collected as a batch by
 * email). Deriving the list instead of hardcoding four labels is what keeps
 * the stepper honest: an agency sees three steps and is on 2 of 3, not
 * mysteriously teleported from step 1 to step 3.
 */
const STEPS: Record<StepId, MessageKey> = {
  type: "advertise.stepper.s1",
  package: "advertise.stepper.s2",
  details: "advertise.stepper.s3",
  profile: "advertise.stepper.profile",
  done: "advertise.stepper.s4",
};

function stepsFor(buyerType: BuyerType): StepId[] {
  return buyerType === "agency"
    ? ["type", "details", "done"]
    : ["type", "package", "details", "profile", "done"];
}

export const Route = createFileRoute("/advertise")({
  head: ({ match }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    return {
      meta: [
        { title: msg(m, "advertise.meta.title", { site: t.name }) },
        {
          name: "description",
          content: msg(m, "advertise.meta.description"),
        },
        // Sibling sites in the same language would still duplicate this page,
        // and a checkout funnel has no search job. Link-only surface.
        { name: "robots", content: ROBOTS_NOINDEX },
        { name: "googlebot", content: ROBOTS_NOINDEX },
      ],
      links: [{ rel: "canonical", href: canonical(t, "/advertise") }],
    };
  },
  component: AdvertisePage,
});

const EMPTY_PROFILE = {
  profile_name: "",
  age: "",
  city: "",
  bio: "",
  photo_url: "",
  cover_url: "",
  instagram: "",
  tiktok: "",
  telegram: "",
  twitter: "",
  languages: [] as string[],
  categories: [] as string[],
  price_usd: "",
  free_trial: false,
  subscribers: "",
  likes: "",
  posts: "",
  media_count: "",
  joined: "",
};

function AdvertisePage() {
  const tenant = useTenant();
  const t = useT();
  const [step, setStep] = useSessionDraft<StepId>(
    `promo:${tenant.key}:step`,
    "type",
  );
  const [buyerType, setBuyerType] = useSessionDraft<BuyerType>(
    `promo:${tenant.key}:buyer`,
    "solo",
  );
  const [pkg, setPkg] = useSessionDraft<PackageKey>(
    `promo:${tenant.key}:package`,
    "starter",
  );
  const [form, setForm] = useSessionDraft(`promo:${tenant.key}:contact`, {
    name: "",
    email: "",
    messenger: "",
    handle: "",
    message: "",
  });
  const [profile, setProfile] = useSessionDraft(
    `promo:${tenant.key}:profile`,
    EMPTY_PROFILE,
  );
  const [orderId, setOrderId] = useSessionDraft<string>(
    `promo:${tenant.key}:reference`,
    "",
  );
  const [pendingOrder, setPendingOrder] = useSessionDraft<
    Database["public"]["Tables"]["promo_orders"]["Insert"] | null
  >(`promo:${tenant.key}:pending`, null);
  const sending = useRef(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverErr, setServerErr] = useState<string | null>(null);
  // Honeypot — same silent spam protection as the contact form.
  const [company, setCompany] = useState("");

  const agencyFrom = `€${AGENCY_FROM}`;
  const selected =
    pkg === "agency"
      ? { name: t("advertise.s1.agencyTitle"), price: AGENCY_FROM }
      : PACKAGES.find((p) => p.key === pkg)!;
  const steps = stepsFor(buyerType);
  const stepIndex = steps.indexOf(step);

  const setP = <K extends keyof typeof EMPTY_PROFILE>(
    k: K,
    v: (typeof EMPTY_PROFILE)[K],
  ) => setProfile((p) => ({ ...p, [k]: v }));

  const chooseType = (bt: BuyerType) => {
    setBuyerType(bt);
    if (bt === "agency") {
      setPkg("agency");
      setStep("details"); // agencies skip packages — scope is custom
    } else {
      setPkg("starter");
      setStep("package");
    }
  };

  /** Contact step — everything needed to raise the invoice. */
  function submitDetails(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = t("advertise.form.errName");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      errs.email = t("advertise.form.errEmail");
    if (form.handle.trim().length < 2)
      errs.handle = t("advertise.form.errHandle");
    // Same predicate as the contact form, deliberately shared: a buyer who
    // cannot be reached is worse here than there — this one is a paid order
    // whose next step is the operator sending payment instructions.
    if (form.messenger.trim() && !isReachableMessenger(form.messenger.trim()))
      errs.messenger = t("advertise.form.errMessenger");
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    if (buyerType === "agency") {
      void placeOrder();
      return;
    }
    // Seed the profile name from the buyer's — the common case is one creator
    // ordering for herself, and a prefilled field she can correct beats an
    // empty one she has to fill.
    setProfile((p) => ({
      ...p,
      profile_name: p.profile_name || form.name.trim(),
      languages: p.languages.length
        ? p.languages
        : [tenant.defaultCreatorLanguage],
    }));
    setErrors({});
    setStep("profile");
  }

  /** Profile step — only what the operator cannot look up herself is required. */
  function submitProfile(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!profile.photo_url) errs.photo_url = t("advertise.p.errPhoto");
    if (profile.profile_name.trim().length < 2)
      errs.profile_name = t("advertise.p.errName");
    const age = Number(profile.age);
    if (!Number.isFinite(age) || age < 18 || age > 99)
      errs.age = t("advertise.p.errAge");
    if (profile.city.trim().length < 2) errs.city = t("advertise.p.errCity");
    if (profile.bio.trim().length < 20) errs.bio = t("advertise.p.errBio");
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    void placeOrder();
  }

  async function placeOrder() {
    if (sending.current) return;
    if (company) return; // bot filled the honeypot — drop silently
    sending.current = true;
    const id = orderId || crypto.randomUUID();
    setOrderId(id);
    setSubmitting(true);
    setServerErr(null);
    const num = (v: string) => {
      const n = Number(v.replace(",", "."));
      return v.trim() && Number.isFinite(n) ? n : null;
    };
    const payload = pendingOrder ?? {
      id,
      site_id: tenant.key,
      buyer_type: buyerType,
      package: pkg,
      price_eur: selected.price,
      name: form.name.trim(),
      email: form.email.trim(),
      messenger: form.messenger.trim(),
      handle: form.handle.trim(),
      message: form.message.trim(),
      // Agencies never see the profile step, so these stay at their defaults.
      profile_name: profile.profile_name.trim(),
      age: num(profile.age),
      city: profile.city.trim(),
      bio: profile.bio.trim(),
      photo_url: profile.photo_url,
      cover_url: profile.cover_url,
      instagram: profile.instagram.trim().replace(/^@+/, ""),
      tiktok: profile.tiktok.trim().replace(/^@+/, ""),
      telegram: profile.telegram.trim().replace(/^@+/, ""),
      twitter: profile.twitter.trim().replace(/^@+/, ""),
      languages: profile.languages,
      categories: profile.categories,
      price_usd: num(profile.price_usd),
      free_trial: profile.free_trial,
      subscribers: profile.subscribers.trim(),
      likes: profile.likes.trim(),
      posts: profile.posts.trim(),
      media_count: profile.media_count.trim(),
      joined: profile.joined,
    };
    setPendingOrder(payload);
    let error: { code?: string; message: string } | null = null;
    try {
      ({ error } = await supabase.from("promo_orders").insert(payload));
    } catch {
      error = { message: "network" };
    }
    sending.current = false;
    setSubmitting(false);
    if (error && error.code !== "23505") {
      if (error.code && error.code !== "PGRST000") setPendingOrder(null);
      setServerErr(
        error.message.includes("rate_limited")
          ? t("advertise.form.errRate")
          : t("advertise.form.errGeneric"),
      );
      return;
    }
    setStep("done");
  }

  const liveSiteCount = Object.values(TENANTS).filter((x) => x.live).length;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* Stepper */}
        <nav
          aria-label={t("advertise.stepper.aria")}
          className="border-b border-[var(--hairline)] bg-muted/30"
        >
          <ol className="mx-auto flex max-w-3xl items-center justify-center gap-3 px-4 py-4 sm:gap-6">
            {steps.map((id, i) => {
              const done = stepIndex > i;
              const active = stepIndex === i;
              return (
                <li key={id} className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      done
                        ? "bg-[var(--success,#16a34a)] text-white"
                        : active
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span
                    className={`hidden text-sm sm:block ${
                      active
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {t(STEPS[id])}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-14">
          {step !== "done" && (
            <p className="caption mb-5 text-center">
              {t("advertise.draftNotice")}
            </p>
          )}
          {/* ---------------- Step: type ---------------- */}
          {step === "type" && (
            <>
              <header className="text-center">
                <h1 className="h1">{t("advertise.s1.title")}</h1>
                <p className="copy mx-auto mt-3 max-w-xl">
                  {t("advertise.s1.intro", { count: liveSiteCount })}
                </p>
              </header>
              {/* The header "Add profile" button lands here, so the free
                  path must stay one click away — a paid wall behind that
                  label would be a bait-and-switch. */}
              <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => chooseType("solo")}
                  className="card-base card-hover flex flex-col items-center gap-4 p-8 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </span>
                  <span className="h3">{t("advertise.s1.soloTitle")}</span>
                  <span className="copy text-sm">
                    {t("advertise.s1.soloText")}
                  </span>
                  <span className="btn btn-primary btn-sm mt-2 w-full justify-center">
                    {t("advertise.s1.soloCta")}{" "}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => chooseType("agency")}
                  className="card-base card-hover flex flex-col items-center gap-4 p-8 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Building2 className="h-6 w-6 text-primary" />
                  </span>
                  <span className="h3">{t("advertise.s1.agencyTitle")}</span>
                  <span className="copy text-sm">
                    {t("advertise.s1.agencyText", { price: agencyFrom })}
                  </span>
                  <span className="btn btn-secondary btn-sm mt-2 w-full justify-center">
                    {t("advertise.s1.agencyCta")}{" "}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
              <p className="caption mt-8 text-center">
                {t("advertise.s1.freeLead")}{" "}
                <Link
                  to="/add-profile"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {t("advertise.s1.freeLink")}
                </Link>
              </p>
            </>
          )}

          {/* ---------------- Step: packages (solo) ---------------- */}
          {step === "package" && (
            <>
              <header className="text-center">
                <h1 className="h1">{t("advertise.s2.title")}</h1>
                <p className="copy mx-auto mt-3 max-w-2xl">
                  {t("advertise.s2.intro")}
                </p>
              </header>
              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {PACKAGES.map((p) => (
                  <div
                    key={p.key}
                    className={`card-base relative flex flex-col p-6 ${
                      p.highlight
                        ? "border-primary shadow-[var(--shadow-2)]"
                        : ""
                    }`}
                  >
                    {p.highlight && (
                      <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                        <Star className="h-3 w-3" /> {t("advertise.s2.popular")}
                      </span>
                    )}
                    <h2 className="h3 text-center">{p.name}</h2>
                    <p className="mt-2 text-center">
                      <span className="stat font-display text-4xl font-semibold text-foreground">
                        €{p.price}
                      </span>
                    </p>
                    <p className="caption mt-1 text-center">{t(p.tagline)}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {p.includes.map((line) => (
                        <li key={line} className="flex gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{t(line)}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        setPkg(p.key);
                        setStep("details");
                      }}
                      className={`btn btn-block mt-6 ${
                        p.highlight ? "btn-primary" : "btn-secondary"
                      }`}
                    >
                      {t("advertise.s2.choose", { name: p.name })}
                    </button>
                  </div>
                ))}
              </div>
              <p className="caption mx-auto mt-8 max-w-2xl text-center">
                {t("advertise.s2.honesty")}
              </p>
            </>
          )}

          {/* ---------------- Step: details ---------------- */}
          {step === "details" && (
            <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_360px]">
              <div>
                <h1 className="h2">{t("advertise.s3.title")}</h1>
                <p className="copy mt-2">
                  {buyerType === "agency"
                    ? t("advertise.s3.introAgency")
                    : t("advertise.s3.introSolo")}
                </p>
                <form
                  onSubmit={submitDetails}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  {/* Honeypot */}
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="hidden"
                  />
                  <FormField
                    label={t("advertise.form.name")}
                    error={errors.name}
                  >
                    <input
                      className="input"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      autoComplete="name"
                    />
                  </FormField>
                  <FormField
                    label={t("advertise.form.email")}
                    error={errors.email}
                  >
                    <input
                      className="input"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      autoComplete="email"
                    />
                  </FormField>
                  {/* The profile step further on collects an OPTIONAL Telegram
                      as a public social link. This one is the buyer's private
                      contact and is never published, which two fields both
                      saying "Telegram" makes worth stating outright. */}
                  <FormField
                    label={`${t("advertise.form.messenger")} (${t("advertise.p.optional")})`}
                    hint={t("shared.messenger.private")}
                    error={errors.messenger}
                  >
                    <input
                      className="input"
                      type="text"
                      value={form.messenger}
                      onChange={(e) =>
                        setForm({ ...form, messenger: e.target.value })
                      }
                      autoComplete="tel"
                      maxLength={64}
                      placeholder={t("advertise.form.messengerPlaceholder")}
                    />
                  </FormField>
                  <FormField
                    label={
                      buyerType === "agency"
                        ? t("advertise.form.handleAgency")
                        : t("advertise.form.handleSolo")
                    }
                    error={errors.handle}
                  >
                    <input
                      className="input"
                      value={form.handle}
                      onChange={(e) =>
                        setForm({ ...form, handle: e.target.value })
                      }
                      placeholder={t("advertise.form.handlePlaceholder")}
                    />
                  </FormField>
                  <FormField label={t("advertise.form.notes")}>
                    <textarea
                      className="input min-h-24"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={
                        buyerType === "agency"
                          ? t("advertise.form.notesPhAgency")
                          : t("advertise.form.notesPhSolo")
                      }
                    />
                  </FormField>
                  {serverErr && (
                    <p role="alert" className="text-sm text-destructive">
                      {serverErr}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary btn-lg btn-block"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        {buyerType === "agency"
                          ? t("advertise.form.submit")
                          : t("advertise.s3.continue")}{" "}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="caption text-center">
                    {t("advertise.form.invoiceNote")}
                  </p>
                </form>
              </div>

              <aside className="card-base h-fit p-6">
                <h2 className="microlabel">{t("advertise.sum.title")}</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">
                      {t("advertise.sum.type")}
                    </dt>
                    <dd className="font-medium">
                      {buyerType === "agency"
                        ? t("advertise.s1.agencyTitle")
                        : t("advertise.s1.soloTitle")}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">
                      {t("advertise.sum.package")}
                    </dt>
                    <dd className="font-medium">{selected.name}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">
                      {t("advertise.sum.payment")}
                    </dt>
                    <dd className="font-medium">
                      {t("advertise.sum.paymentValue")}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[var(--hairline)] pt-3">
                    <dt className="font-semibold">
                      {t("advertise.sum.total")}
                    </dt>
                    <dd className="stat font-display text-xl font-semibold text-primary">
                      {pkg === "agency"
                        ? t("advertise.sum.from", { price: agencyFrom })
                        : `€${selected.price}`}
                    </dd>
                  </div>
                </dl>
                {pkg !== "agency" && (
                  <button
                    type="button"
                    onClick={() => setStep("package")}
                    className="btn btn-secondary btn-sm btn-block mt-5"
                  >
                    {t("advertise.sum.change")}
                  </button>
                )}
              </aside>
            </div>
          )}

          {/* ---------------- Step: profile (solo) ---------------- */}
          {step === "profile" && (
            <div>
              <p className="mb-4 text-center font-semibold">
                {t("advertise.sum.title")}: {selected.name} · €{selected.price}{" "}
                · {tenant.name}
              </p>
              <ProfileStep
                profile={profile}
                setP={setP}
                errors={errors}
                submitting={submitting}
                serverErr={serverErr}
                onSubmit={submitProfile}
                onBack={() => setStep("details")}
              />
            </div>
          )}

          {/* ---------------- Step: done ---------------- */}
          {step === "done" && (
            <div className="mx-auto max-w-xl text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--success,#16a34a)]" />
              <h1 className="h1 mt-6">{t("advertise.s4.title")}</h1>
              <p className="mt-4 font-mono text-lg">
                #{orderId.slice(0, 8).toUpperCase()}
              </p>
              <p className="mt-2">
                {pendingOrder?.package ?? selected.name} · €
                {pendingOrder?.price_eur ?? selected.price} · {tenant.name}
              </p>
              <p className="copy mt-3">
                {t("advertise.s4.text1", {
                  name: (pendingOrder?.name ?? form.name)
                    .trim()
                    .split(/\s+/)[0],
                })}
                <strong>{pendingOrder?.email ?? form.email}</strong>
                {t("advertise.s4.text2")}
              </p>
              {/* The address is already named above, so only the second half of
                  the reply notice applies here — and it matters more on this
                  screen than anywhere else: what lands in the filtered folder
                  is the invoice for an order she has already placed. */}
              <p className="caption mt-3">{t("shared.reply.spam")}</p>
              <button
                type="button"
                className="btn btn-secondary mt-5"
                onClick={() => {
                  setForm({
                    name: "",
                    email: "",
                    messenger: "",
                    handle: "",
                    message: "",
                  });
                  setProfile(EMPTY_PROFILE);
                  setPendingOrder(null);
                  setOrderId("");
                  setPkg("starter");
                  setBuyerType("solo");
                  setStep("type");
                }}
              >
                {t("advertise.newOrder")}
              </button>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

/** Section shell — heading, optional badge, help line, then the fields. */
function Section({
  title,
  help,
  optional,
  children,
}: {
  title: string;
  help?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <section className="card-base p-5 sm:p-6">
      <h2 className="h3 flex flex-wrap items-center gap-2">
        {title}
        {optional && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            {t("advertise.p.optional")}
          </span>
        )}
      </h2>
      {help && <p className="caption mt-1">{help}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

/**
 * Chip multi-select for the two public taxonomies. Rendered as buttons rather
 * than a listbox because this is a phone-first consumer funnel — the same
 * choice the category chips on the directory pages make.
 */
function ChipPicker({
  legend,
  options,
  values,
  onChange,
}: {
  legend: string;
  options: { value: string; label: string }[];
  values: string[];
  onChange: (next: string[]) => void;
}) {
  if (options.length === 0) return null;
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = values.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              onClick={() =>
                onChange(
                  on
                    ? values.filter((v) => v !== o.value)
                    : [...values, o.value],
                )
              }
              aria-pressed={on}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ProfileStep({
  profile,
  setP,
  errors,
  submitting,
  serverErr,
  onSubmit,
  onBack,
}: {
  profile: typeof EMPTY_PROFILE;
  setP: <K extends keyof typeof EMPTY_PROFILE>(
    k: K,
    v: (typeof EMPTY_PROFILE)[K],
  ) => void;
  errors: Record<string, string>;
  submitting: boolean;
  serverErr: string | null;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}) {
  const t = useT();
  const catsQ = useCategories();
  const langsQ = useLanguages();

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto max-w-3xl">
      <header>
        <h1 className="h2">{t("advertise.p.title")}</h1>
        <p className="copy mt-2">{t("advertise.p.intro")}</p>
      </header>

      <div className="mt-6 space-y-5">
        <Section
          title={t("advertise.p.photos")}
          help={t("advertise.p.photosHelp")}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <ImageUpload
                label={t("advertise.p.photo")}
                value={profile.photo_url}
                onChange={(url) => setP("photo_url", url)}
                folder="profiles"
                preset="profile"
                bucket="order-uploads"
                requireAuth={false}
                previewClass="h-40 w-32"
              />
              {errors.photo_url && (
                <p role="alert" className="field-error">
                  {errors.photo_url}
                </p>
              )}
            </div>
            <div>
              <ImageUpload
                label={`${t("advertise.p.cover")} (${t("advertise.p.optional")})`}
                value={profile.cover_url}
                onChange={(url) => setP("cover_url", url)}
                folder="covers"
                preset="cover"
                bucket="order-uploads"
                requireAuth={false}
                previewClass="h-24 w-40"
              />
              {errors.cover_url && (
                <p role="alert" className="field-error">
                  {errors.cover_url}
                </p>
              )}
            </div>
          </div>
        </Section>

        <Section title={t("advertise.p.basics")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label={t("advertise.p.displayName")}
              error={errors.profile_name}
            >
              <input
                className="input"
                value={profile.profile_name}
                onChange={(e) => setP("profile_name", e.target.value)}
                maxLength={120}
                placeholder={t("advertise.p.displayNamePh")}
              />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label={t("advertise.p.age")} error={errors.age}>
                <input
                  className="input"
                  type="number"
                  inputMode="numeric"
                  min={18}
                  max={99}
                  value={profile.age}
                  onChange={(e) => setP("age", e.target.value)}
                />
              </FormField>
              <FormField label={t("advertise.p.city")} error={errors.city}>
                <input
                  className="input"
                  value={profile.city}
                  onChange={(e) => setP("city", e.target.value)}
                  maxLength={120}
                  autoComplete="address-level2"
                  placeholder={t("advertise.p.cityPh")}
                />
              </FormField>
            </div>
          </div>
          <FormField label={t("advertise.p.bio")} error={errors.bio}>
            <textarea
              className="input min-h-28"
              value={profile.bio}
              onChange={(e) => setP("bio", e.target.value)}
              maxLength={800}
              placeholder={t("advertise.p.bioPh")}
            />
          </FormField>
          <ChipPicker
            legend={t("advertise.p.languages")}
            values={profile.languages}
            onChange={(v) => setP("languages", v)}
            options={(langsQ.data ?? []).map((l) => ({
              value: l.code,
              label: l.label,
            }))}
          />
          <ChipPicker
            legend={t("advertise.p.categories")}
            values={profile.categories}
            onChange={(v) => setP("categories", v)}
            options={(catsQ.data ?? []).map((c) => ({
              value: c.label,
              label: c.label,
            }))}
          />
        </Section>

        <Section
          title={t("advertise.p.socials")}
          help={t("advertise.p.socialsHelp")}
          optional
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["instagram", "Instagram"],
                ["tiktok", "TikTok"],
                ["telegram", "Telegram"],
                ["twitter", "X (Twitter)"],
              ] as const
            ).map(([key, label]) => (
              <FormField key={key} label={label}>
                <input
                  className="input"
                  value={profile[key]}
                  onChange={(e) => setP(key, e.target.value)}
                  maxLength={200}
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="@username"
                />
              </FormField>
            ))}
          </div>
        </Section>

        <Section
          title={t("advertise.p.stats")}
          help={t("advertise.p.statsHelp")}
          optional
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={t("advertise.p.price")}>
              <input
                className="input"
                inputMode="decimal"
                value={profile.price_usd}
                onChange={(e) => setP("price_usd", e.target.value)}
                placeholder="9.99"
              />
            </FormField>
            <FormField label={t("advertise.p.joined")}>
              <input
                className="input"
                type="month"
                value={profile.joined}
                onChange={(e) => setP("joined", e.target.value)}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <FormField label={t("advertise.p.subscribers")}>
              <input
                className="input"
                value={profile.subscribers}
                onChange={(e) => setP("subscribers", e.target.value)}
                maxLength={40}
                placeholder="12.4k"
              />
            </FormField>
            <FormField label={t("advertise.p.likes")}>
              <input
                className="input"
                value={profile.likes}
                onChange={(e) => setP("likes", e.target.value)}
                maxLength={40}
                placeholder="180k"
              />
            </FormField>
            <FormField label={t("advertise.p.posts")}>
              <input
                className="input"
                inputMode="numeric"
                value={profile.posts}
                onChange={(e) => setP("posts", e.target.value)}
                maxLength={20}
                placeholder="820"
              />
            </FormField>
            <FormField label={t("advertise.p.media")}>
              <input
                className="input"
                inputMode="numeric"
                value={profile.media_count}
                onChange={(e) => setP("media_count", e.target.value)}
                maxLength={20}
                placeholder="1450"
              />
            </FormField>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={profile.free_trial}
              onChange={(e) => setP("free_trial", e.target.checked)}
              className="h-4 w-4 rounded border-border accent-[var(--primary)]"
            />
            {t("advertise.p.freeTrial")}
          </label>
        </Section>
      </div>

      {serverErr && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {serverErr}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onBack}
          className="btn btn-secondary btn-lg"
        >
          <ArrowLeft className="h-4 w-4" /> {t("advertise.p.back")}
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary btn-lg flex-1"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {t("advertise.form.submit")} <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      <p className="caption mt-4 text-center">{t("advertise.p.consent")}</p>
    </form>
  );
}
