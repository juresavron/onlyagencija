import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Star,
  AlertTriangle,
  Globe2,
  Sparkles,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useConfirm } from "@/hooks/useConfirm";
import {
  Group,
  Field,
  Divider,
  NumberInput,
  CountedTextarea,
  SwitchRow,
  inputCls,
} from "@/components/admin/form-primitives";
import { TaxonomyPickers } from "@/components/admin/creator-form/TaxonomyPickers";
import { PriceFields } from "@/components/admin/creator-form/PriceFields";
import { UploadOrUrlField } from "@/components/admin/creator-form/CreatorFormTabs";
import { citiesForTenant } from "@/tenants/cities";
import {
  emptyCreator,
  slugify,
  normalizeOnlyFansUrl,
  deriveFromOnlyFansUrl,
  RESPONSE_TIMES,
  humanizePgError,
  slugConflictExists,
} from "@/lib/admin/creators";
import { parseLoose } from "@/lib/admin/parse-number";
import { generateForSites } from "@/lib/admin/copy-ai";
import { TENANTS } from "@/tenants";
import type { SiteConfig } from "@/tenants/types";
import { LIVE_TENANTS } from "./tenants";

/**
 * The managed-creator creation wizard: identity once, copy per country, N
 * inserts.
 *
 * Split out of admin.managed.tsx, which had grown to 1,900 lines holding both
 * this and the daily-use list. They are different jobs on different clocks —
 * the list is opened many times a day to publish and price, the wizard once per
 * creator — and reading either meant scrolling past the other.
 */

type PerSiteCopy = {
  description: string;
  bio: string;
  bioLong: string;
  /** Real taxonomy values, picked per site — categories are per-site rows. */
  categories: string[];
  languages: string[];
  /**
   * Registry slug ("" = unset, "-" = nationwide/undisclosed). Starts at "-"
   * rather than "" — see emptyCopy.
   */
  citySlug: string;
  city: string;
  /**
   * OnlyFans link for THIS country. Empty = use the shared one from Identity,
   * which is the normal case.
   *
   * The override exists for creators running more than one account — a free
   * page alongside a VIP page, or a separate account for a market. When it is
   * set the displayed handle is re-derived FROM IT rather than kept from
   * Identity, because a profile that reads @millxxo while linking to
   * /millxxo_vip is a profile that lies about where it sends you.
   */
  profileUrl: string;
};

/**
 * A country panel's starting state.
 *
 * Language and city are PRE-FILLED rather than left blank, because blank is
 * never the right answer for either and leaving them so made the operator
 * repeat the same two choices nineteen times:
 *
 * - Language is the language that site publishes in. It is not a judgement
 *   call, it is `defaultCreatorLanguage`, and no visible creator in the roster
 *   has an empty language.
 * - City defaults to nationwide/undisclosed, which is what 72% of the live
 *   roster uses. It is the honest default: a managed creator's city is a
 *   per-market editorial choice, so guessing a real one would publish a
 *   location claim about a real person on nineteen sites that nobody made.
 *
 * Both remain editable per country — this only changes where the operator
 * starts, not what they can say.
 */
const emptyCopy = (tenant: SiteConfig): PerSiteCopy => ({
  description: "",
  bio: "",
  bioLong: "",
  categories: [],
  languages: [tenant.defaultCreatorLanguage],
  citySlug: "-",
  city: "-",
  profileUrl: "",
});

// ---------------------------------------------------------------------------
// Creation wizard: identity once, copy per country, N inserts.
// ---------------------------------------------------------------------------

export function ManagedWizard({
  onClose,
  onDone,
}: {
  onClose: () => void;
  onDone: () => void;
}) {
  const { confirm, dialog } = useConfirm();
  // Shared identity — the same real person on every site, so these must NOT
  // vary per country. Anything a visitor could cross-check against the actual
  // OnlyFans account lives here.
  const [id, setId] = useState({
    name: "",
    handle: "",
    profile_url: "",
    image: "",
    cover: "",
    age: 21,
    joined: new Date().toISOString().slice(0, 7),
    // Numbers, not strings: these feed the shared PriceFields trio, and the
    // string pair used to be parsed with `Number(...) || 0` — so "9,99", the
    // ordinary spelling in most of these nineteen countries, published as $0.
    price: 9.99,
    price_full: null as number | null,
    free_trial: false,
    subscribers: "",
    likes: "",
    posts: 0,
    media: 0,
    response_time: "< 24h",
    instagram: "",
    tiktok: "",
    telegram: "",
    // TRUE for managed creators, unlike emptyCreator. This defaulted to false
    // on the reasoning that "verified" is a trust claim nobody had checked —
    // which holds for a scraped listing, but not here. A managed creator is
    // someone the operator represents and has the account details for, so the
    // badge is the one thing they CAN confirm. Still a switch: turn it off for
    // the rare account that genuinely lacks the badge.
    verified: true,
  });
  const setIdField = <K extends keyof typeof id>(k: K, v: (typeof id)[K]) =>
    setId((s) => ({ ...s, [k]: v }));

  const [visible, setVisible] = useState(false);
  const [included, setIncluded] = useState<Record<string, boolean>>(
    Object.fromEntries(LIVE_TENANTS.map((t) => [t.key, true])),
  );
  const [copy, setCopy] = useState<Record<string, PerSiteCopy>>(
    Object.fromEntries(LIVE_TENANTS.map((t) => [t.key, emptyCopy(t)])),
  );
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [writing, setWriting] = useState<{
    done: number;
    total: number;
  } | null>(null);
  /* One country panel open at a time — nineteen expanded forms is the wall of
     fields this wizard already struggles with. */
  const [openCountry, setOpenCountry] = useState<string | null>(null);

  /**
   * Per-country outcome of the last "write copy" run.
   *
   * copy-ai already reports which sites failed and why — `onResult` gets the
   * error and `generateForSites` returns a `failed` array. The wizard threw
   * both away and showed "4 failed" in a toast with one error string and no
   * country names, so the operator could not tell an API refusal apart from a
   * country they simply had not written yet: both render the same grey
   * "needs description" pill.
   */
  const [writeState, setWriteState] = useState<
    Record<string, { status: "written" | "failed"; error?: string }>
  >({});

  /**
   * Manual slug override.
   *
   * The slug used to be `slugify(id.name)` with no input anywhere, which is a
   * hard dead end for the population this wizard exists for: slugify() strips
   * everything outside [a-z0-9], so a stylized or non-Latin display name —
   * "𝑴𝒊𝒂", "мия" — returns "". With Visible on, all nineteen inserts then fail
   * `creators_visible_slug_valid`; with Visible off they insert fine and every
   * later Publish click fails instead. The migration that added that
   * constraint cites this exact failure as a launch blocker on the gr pilot.
   */
  const [slugOverride, setSlugOverride] = useState("");
  const autoSlug = slugify(id.name);
  const slug = slugOverride.trim() || autoSlug;

  const setSiteCopy = (key: string, patch: Partial<PerSiteCopy>) =>
    setCopy((c) => ({ ...c, [key]: { ...c[key], ...patch } }));

  /**
   * Anything worth confirming a discard over. Nineteen countries of copy is a
   * 20-40 minute session and both Cancel buttons used to drop it with no
   * prompt — while the sibling CreatorForm has guarded exactly this with
   * useConfirm since it was written.
   */
  const dirty =
    !!id.name.trim() ||
    !!id.handle.trim() ||
    !!id.profile_url.trim() ||
    LIVE_TENANTS.some((t) => copy[t.key].description.trim());

  const requestClose = async () => {
    if (saving) return;
    if (
      dirty &&
      !(await confirm({
        title: "Discard this managed creator?",
        description:
          "The copy written for each country will be lost. This cannot be undone.",
        confirmLabel: "Discard",
        destructive: true,
      }))
    )
      return;
    onClose();
  };

  // Escape closes — through the same guard. The wizard declared
  // role="dialog"/aria-modal but implemented none of the contract; the sibling
  // CreatorForm has had this since it was written. Skipped while a confirm or
  // cropper is stacked above, which owns the keyboard.
  const closeRef = useRef(requestClose);
  closeRef.current = requestClose;
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (document.querySelector('[role="alertdialog"]')) return;
      closeRef.current();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /**
   * Write the copy for every selected country at once.
   *
   * NOT one description translated nineteen ways. A managed creator is the
   * network's one exception to the disjoint-roster rule — the same person
   * really is on every site — so nineteen translations of one paragraph would
   * be nineteen near-identical pages, which is what managed_copy_audit()
   * flags and what makes sibling sites read as doorways. Each country is
   * generated independently and few-shot on its OWN roster, so it comes back
   * in that site's language and that site's register.
   *
   * Existing text is never overwritten: `onlyEmpty` is how the button behaves
   * by default, so a description already edited by hand survives a second
   * click on a country that failed the first time.
   */
  async function writeAllCopy(onlyEmpty: boolean) {
    if (writing) return;
    if (!id.name.trim()) {
      setErr("Add the name first — it is what the copy is written about.");
      return;
    }
    const targets = LIVE_TENANTS.filter(
      (t) => included[t.key] && (!onlyEmpty || !copy[t.key].description.trim()),
    );
    if (targets.length === 0) {
      setErr(
        onlyEmpty
          ? "Every selected country already has a description."
          : "Select at least one country.",
      );
      return;
    }
    setErr(null);
    setWriting({ done: 0, total: targets.length });

    const { written, failed } = await generateForSites(
      targets.map((t) => t.key),
      (siteId) => {
        const c = copy[siteId];
        const city =
          c.citySlug && c.citySlug !== "-"
            ? (citiesForTenant(siteId).find((x) => x.slug === c.citySlug)
                ?.name ?? null)
            : null;
        return {
          name: id.name.trim(),
          city,
          subscribers: id.subscribers || null,
          likes: id.likes || null,
          price: id.price || null,
          freeTrial: id.free_trial,
          instagram: id.instagram || null,
          tiktok: id.tiktok || null,
        };
      },
      (siteId, generated, error) => {
        setWriting((w) => (w ? { ...w, done: w.done + 1 } : w));
        if (!generated) {
          setWriteState((s) => ({
            ...s,
            [siteId]: { status: "failed", error },
          }));
          return;
        }
        setWriteState((s) => ({ ...s, [siteId]: { status: "written" } }));
        if (!onlyEmpty) {
          // "Rewrite all" — the operator explicitly asked for replacement and
          // confirmed it.
          setSiteCopy(siteId, {
            description: generated.description,
            bio: generated.bio,
            bioLong: generated.bio_long,
            categories: generated.categories,
          });
          return;
        }
        // Otherwise fill only what is EMPTY, per field. The doc comment above
        // has always claimed existing text is never overwritten, but the
        // `onlyEmpty` filter tested the description ALONE while the write
        // replaced bio, long bio and categories too — so a hand-written German
        // long bio was silently destroyed whenever its card description
        // happened to still be blank.
        const c = copy[siteId];
        setSiteCopy(siteId, {
          ...(c.description.trim()
            ? {}
            : { description: generated.description }),
          ...(c.bio.trim() ? {} : { bio: generated.bio }),
          ...(c.bioLong.trim() ? {} : { bioLong: generated.bio_long }),
          ...(c.categories.length ? {} : { categories: generated.categories }),
        });
      },
    );

    setWriting(null);
    if (failed.length === 0) {
      toast.success(
        `Copy written for ${written} countries — read it before saving`,
      );
    } else {
      // Name the countries, and keep it on screen. A toast auto-dismisses, and
      // "4 failed" with one error string left the operator unable to tell an
      // API refusal from a country they simply hadn't written yet — both show
      // the same grey "needs description" pill.
      const names = failed
        .map((f) => TENANTS[f.siteId]?.name ?? f.siteId.toUpperCase())
        .join(", ");
      setErr(`Copy failed for ${names} — ${failed[0].error}`);
      toast.error(
        `${written} written, ${failed.length} failed — ${failed[0].error}`,
      );
    }
  }

  async function save() {
    if (saving) return;
    setErr(null);
    const sites = LIVE_TENANTS.filter((t) => included[t.key]);
    if (!id.name.trim() || !id.handle.trim() || !id.profile_url.trim()) {
      setErr("Name, handle and OnlyFans URL are required.");
      return;
    }
    if (sites.length === 0) {
      setErr("Select at least one country.");
      return;
    }
    // Distinct copy is the entire basis for listing one person across sites
    // without it reading as duplicate content — refuse to create without it.
    const missing = sites.filter((t) => !copy[t.key].description.trim());
    if (missing.length > 0) {
      setErr(
        `Write a description for: ${missing.map((t) => t.key.toUpperCase()).join(", ")}`,
      );
      return;
    }
    // Identical copy across sites is the exact failure this whole feature is
    // built to avoid, and until now nothing checked for it until AFTER
    // publishing: managed_copy_audit() runs server-side and reports on the
    // list page. All nineteen strings are right here in local state.
    const byDescription = new Map<string, string[]>();
    for (const t of sites) {
      const k = copy[t.key].description.trim().toLowerCase();
      if (k) byDescription.set(k, [...(byDescription.get(k) ?? []), t.key]);
    }
    const dupe = [...byDescription.values()].find((g) => g.length > 1);
    if (dupe) {
      const langs = new Set(dupe.map((k) => TENANTS[k]?.locale.lang));
      const names = dupe.map((k) => TENANTS[k]?.name ?? k.toUpperCase());
      setErr(
        langs.size === 1
          ? `${names.join(", ")} have identical descriptions and publish in the same language — that is the network's worst duplicate-content case. Rewrite one.`
          : `${names.join(", ")} have identical descriptions. Per-country copy is the reason one person may be listed on every site.`,
      );
      return;
    }
    // A malformed override would silently fall back to the shared link, so the
    // operator would see a saved profile pointing at the wrong account.
    const badLinks = sites.filter((t) => {
      const v = copy[t.key].profileUrl.trim();
      return v !== "" && normalizeOnlyFansUrl(v).error !== null;
    });
    if (badLinks.length > 0) {
      setErr(
        `Fix the OnlyFans link for: ${badLinks.map((t) => t.key.toUpperCase()).join(", ")}`,
      );
      return;
    }
    // Caught here rather than by the DB, because there is no recovery on the
    // other side: with Visible on, all nineteen inserts fail the
    // creators_visible_slug_valid check; with Visible off they succeed and
    // every later Publish click fails instead, one per country.
    if (!/^[a-z0-9-]+$/.test(slug)) {
      setErr(
        autoSlug
          ? "The URL slug can only contain lowercase letters, numbers and hyphens."
          : "This name produces an empty URL slug — names in non-Latin or stylized scripts usually do. Set one manually under Identity.",
      );
      return;
    }
    // One atomic insert of N rows, so a slug already taken on ANY included
    // site rejects all of them. Checking first turns a raw constraint error
    // into a sentence naming the countries.
    setSaving(true);
    const taken: string[] = [];
    for (const t of sites) {
      try {
        if (await slugConflictExists(t.key, slug)) taken.push(t.name);
      } catch {
        // A failed pre-flight must not block the save; the DB is still the
        // authority and humanizePgError explains whatever it rejects.
      }
    }
    if (taken.length > 0) {
      setSaving(false);
      setErr(
        `The slug "${slug}" is already used on ${taken.join(", ")}. Set a different one under Identity.`,
      );
      return;
    }
    const rows = sites.map((t) => {
      const c = copy[t.key];
      // Per-country link, when one is set. The handle travels WITH it: a page
      // reading @millxxo while linking to /millxxo_vip lies about where it
      // sends the visitor, and the handle is the one identity field a reader
      // can check against the destination in one click.
      const override = normalizeOnlyFansUrl(c.profileUrl.trim()).url;
      const profileUrl = override || id.profile_url.trim();
      const handle = override
        ? (deriveFromOnlyFansUrl(override)?.handle ?? id.handle.trim())
        : id.handle.trim();
      return {
        ...emptyCreator,
        site_id: t.key,
        slug,
        name: id.name.trim(),
        handle: handle.replace(/^@/, ""),
        profile_url: profileUrl,
        image: id.image.trim(),
        cover: id.cover.trim(),
        age: id.age,
        joined: id.joined,
        price: id.price,
        price_full: id.price_full,
        free_trial: id.free_trial,
        subscribers: id.subscribers.trim(),
        likes: id.likes.trim(),
        posts: id.posts,
        media: id.media,
        response_time: id.response_time,
        instagram: id.instagram.trim(),
        tiktok: id.tiktok.trim(),
        telegram: id.telegram.trim(),
        verified: id.verified,
        description: c.description.trim(),
        bio: c.bio.trim() || c.description.trim(),
        bio_long: c.bioLong.trim() || c.bio.trim() || c.description.trim(),
        categories: c.categories,
        // Same fallback the per-site creator form gets from
        // emptyCreatorForSite: a country panel left untouched should still
        // list the language that country's site is written in, not nothing.
        languages: c.languages.length
          ? c.languages
          : [t.defaultCreatorLanguage],
        city: c.citySlug === "-" ? "-" : c.city,
        city_slug: c.citySlug === "-" ? "" : c.citySlug,
        is_visible: visible,
        is_managed: true,
        trending: true,
      };
    });
    const { error } = await supabase.from("creators").insert(rows);
    setSaving(false);
    if (error) {
      // Raw Postgres constraint text is not a fixable instruction, and this
      // insert is atomic so nothing partial was created — the wizard stays
      // open with all nineteen countries of copy intact.
      setErr(humanizePgError(error).message);
      return;
    }
    // "Added" without "hidden" is how a creator gets created and then quietly
    // appears on no site at all — say which of the two actually happened.
    toast.success(
      visible
        ? `${id.name} added and published to ${rows.length} countries`
        : `${id.name} added to ${rows.length} countries — hidden until you publish each one below`,
    );
    onDone();
  }

  const includedCount = LIVE_TENANTS.filter((t) => included[t.key]).length;
  /* "12 of 19 done" beats scanning nineteen collapsed rows for a grey pill. */
  const completeCount = LIVE_TENANTS.filter(
    (t) => included[t.key] && copy[t.key].description.trim(),
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Add managed creator"
    >
      {/* flex + max-h on the CARD, not a fixed max-h on the body: the old
          `max-h-[70vh]` body inside an `overflow-y-auto` overlay capped the
          form at 840px on a 1200px screen while leaving 360px empty, and on
          short viewports produced two nested scrollbars with the primary
          action scrolled out of reach. */}
      <div className="card-base flex max-h-[90vh] w-full max-w-4xl flex-col bg-background p-0 shadow-[var(--shadow-3)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-foreground">
              Add managed creator
            </h2>
            <p className="caption">
              Creates one profile per selected country — {includedCount} of{" "}
              {LIVE_TENANTS.length} selected
              {completeCount < includedCount && (
                <>
                  {" · "}
                  <span className="font-medium text-[var(--warning)]">
                    {includedCount - completeCount} still need copy
                  </span>
                </>
              )}
              .
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={saving}
            onClick={requestClose}
          >
            Cancel
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <Group title="Identity">
            <p className="caption -mt-1 mb-3">
              The same person on every site — these must not differ by country,
              or the listings contradict each other and the OnlyFans account
              they point at.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" required>
                <input
                  className={inputCls}
                  value={id.name}
                  onChange={(e) => setIdField("name", e.target.value)}
                />
              </Field>
              <Field label="OnlyFans handle" required>
                <input
                  className={inputCls}
                  value={id.handle}
                  onChange={(e) => setIdField("handle", e.target.value)}
                  placeholder="handle (no @)"
                />
              </Field>
              <Field label="OnlyFans URL" required>
                <input
                  className={inputCls}
                  value={id.profile_url}
                  onChange={(e) => setIdField("profile_url", e.target.value)}
                  placeholder="https://onlyfans.com/…"
                />
              </Field>
              {/* There was no slug control at all, and the slug is derived
                  from the name — so any name outside [a-z0-9] produced an
                  empty slug and a dead end with nothing on screen to fix. */}
              <Field
                label="URL slug"
                required
                hint={
                  slug
                    ? `Same on every country: /${slug}`
                    : "Derived from the name, which produced nothing usable here."
                }
                error={
                  id.name.trim() && !/^[a-z0-9-]+$/.test(slug)
                    ? autoSlug
                      ? "Only lowercase letters, numbers and hyphens."
                      : "This name gives an empty slug — type one here."
                    : null
                }
              >
                <input
                  className={inputCls}
                  value={slugOverride || autoSlug}
                  onChange={(e) => setSlugOverride(e.target.value)}
                  placeholder="mia"
                />
              </Field>
              <Field label="Active since" hint="Month and year">
                <input
                  type="month"
                  className={inputCls}
                  value={id.joined}
                  onChange={(e) => setIdField("joined", e.target.value)}
                />
              </Field>
              {/* The same uploader (with cropping) as the main creator form,
                  not a URL box. A managed profile is an ordinary listing on 19
                  sites at once, so this is the LAST place that should demand a
                  pre-hosted URL — and pasting one URL that 19 rows then share
                  is exactly how you end up with no image on any of them. */}
              <Field label="Profile image" hint="Portrait, ideally 800x1000.">
                <UploadOrUrlField
                  value={id.image}
                  onChange={(url) => setIdField("image", url)}
                  folder="profiles"
                  preset="profile"
                  previewClass="h-40 w-32"
                  placeholder="https://…"
                />
              </Field>
              <Field label="Cover image" hint="Wide, ideally 1600x600.">
                <UploadOrUrlField
                  value={id.cover}
                  onChange={(url) => setIdField("cover", url)}
                  folder="covers"
                  preset="cover"
                  previewClass="h-24 w-64"
                  placeholder="https://…"
                />
              </Field>
            </div>
            <div className="mt-4">
              <SwitchRow
                label="Verified"
                hint="Only when the OnlyFans account really carries the verified badge — this is shown to visitors as a fact."
                checked={id.verified}
                onChange={(v) => setIdField("verified", v)}
                last
              />
            </div>
          </Group>

          <Divider />

          <Group title="Subscription price">
            {/* The very same control as the single-site form. The wizard used
                to offer two bare text boxes and no discount at all, so the
                operator kept price and full price coherent by hand — on the
                surface that writes nineteen listings at once. */}
            <PriceFields
              price={id.price}
              priceFull={id.price_full}
              onChange={(p) =>
                setId((s) => ({
                  ...s,
                  ...(p.price !== undefined ? { price: p.price } : {}),
                  ...(p.priceFull !== undefined
                    ? { price_full: p.priceFull }
                    : {}),
                }))
              }
            />
            <div className="mt-4">
              <SwitchRow
                label="Free trial"
                hint="Shown on the card, and used when the copy is written — so set it before generating."
                checked={id.free_trial}
                onChange={(v) => setIdField("free_trial", v)}
                last
              />
            </div>
          </Group>

          <Divider />

          <Group title="Stats">
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Age" required>
                <NumberInput
                  value={id.age}
                  min={18}
                  onChange={(n) => setIdField("age", n)}
                />
              </Field>
              <Field label="Subscribers" hint="e.g. 12k — blank hides it.">
                <input
                  className={inputCls}
                  value={id.subscribers}
                  onChange={(e) => setIdField("subscribers", e.target.value)}
                />
              </Field>
              <Field label="Likes" hint="e.g. 340k — blank hides it.">
                <input
                  className={inputCls}
                  value={id.likes}
                  onChange={(e) => setIdField("likes", e.target.value)}
                />
              </Field>
              <Field label="Response time">
                <select
                  className={inputCls}
                  value={id.response_time}
                  onChange={(e) => setIdField("response_time", e.target.value)}
                >
                  {RESPONSE_TIMES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Posts">
                <NumberInput
                  value={id.posts}
                  min={0}
                  onChange={(n) => setIdField("posts", n)}
                />
              </Field>
              <Field label="Media" hint="Photos and videos.">
                <NumberInput
                  value={id.media}
                  min={0}
                  onChange={(n) => setIdField("media", n)}
                />
              </Field>
            </div>
          </Group>

          <Divider />

          <Group title="Social links">
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Instagram" hint="Username, without @.">
                <input
                  className={inputCls}
                  value={id.instagram}
                  onChange={(e) => setIdField("instagram", e.target.value)}
                />
              </Field>
              <Field label="TikTok" hint="Username, without @.">
                <input
                  className={inputCls}
                  value={id.tiktok}
                  onChange={(e) => setIdField("tiktok", e.target.value)}
                />
              </Field>
              <Field label="Telegram" hint="Username, without @.">
                <input
                  className={inputCls}
                  value={id.telegram}
                  onChange={(e) => setIdField("telegram", e.target.value)}
                />
              </Field>
            </div>
          </Group>

          <Divider />

          <Group title="Countries & copy">
            <p className="caption -mt-1 mb-3">
              Each country needs its own description, categories and city.
              Identical text across countries is flagged by the duplicate-copy
              audit and weakens every site it appears on.
            </p>

            {/* Writes each country separately rather than translating one
                text — that is the whole point. Nineteen translations of one
                paragraph are nineteen near-identical pages, which is the
                thing the sentence above warns about. */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!!writing || saving}
                onClick={() => writeAllCopy(true)}
              >
                {writing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {writing
                  ? `Writing ${writing.done}/${writing.total}…`
                  : "Write copy for every country"}
              </button>
              {/* Replaces every included country's description, bio, long bio
                  and categories — potentially an hour of hand-written localized
                  copy, with no undo. It was styled as 13px muted footnote text
                  with no button chrome, sitting next to the safe action. */}
              {!writing && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={saving}
                  onClick={async () => {
                    const written = LIVE_TENANTS.filter(
                      (t) => included[t.key] && copy[t.key].description.trim(),
                    ).length;
                    if (
                      written > 0 &&
                      !(await confirm({
                        title: `Replace copy for ${includedCount} countries?`,
                        description: `${written} already have copy you wrote or generated. This replaces all of it and cannot be undone.`,
                        confirmLabel: "Replace all",
                        destructive: true,
                      }))
                    )
                      return;
                    writeAllCopy(false);
                  }}
                >
                  Rewrite all
                </button>
              )}
              <span className="caption">
                Each country is written in its own language and in that
                site&rsquo;s own style, not translated from one text.
              </span>
            </div>
            <div className="space-y-3">
              {LIVE_TENANTS.map((t) => {
                const c = copy[t.key];
                const cities = citiesForTenant(t.key);
                const open = openCountry === t.key;
                return (
                  /* A button + checkbox as siblings, NOT <details>/<summary>.
                     The include checkbox used to sit inside the <summary>,
                     which swallows Enter and Space for its own toggle — so
                     nineteen checkboxes were unreachable by keyboard and
                     inconsistent for assistive tech. Chrome's issues panel
                     flags exactly this ("interactive element inside of a
                     <summary> element"). */
                  <div
                    key={t.key}
                    className="card-base overflow-hidden shadow-[var(--shadow-1)]"
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                      <button
                        type="button"
                        /* Unchecking `include` hides the body while `open`
                           stayed true, so this reported expanded on a panel
                           with nothing in it. */
                        aria-expanded={open && included[t.key]}
                        onClick={() => setOpenCountry(open ? null : t.key)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        <span className="min-w-0 truncate font-medium text-foreground">
                          {t.name}{" "}
                          <span className="text-muted-foreground">
                            ({t.locale.lang.toUpperCase()})
                          </span>
                          {included[t.key] &&
                            (writeState[t.key]?.status === "failed" ? (
                              <span className="ml-2 rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-normal text-destructive">
                                copy failed
                              </span>
                            ) : !c.description.trim() ? (
                              <span className="ml-2 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground">
                                needs description
                              </span>
                            ) : null)}
                        </span>
                        {/* A collapsed row used to show nothing of what was
                            written, so reviewing nineteen generated
                            descriptions meant opening nineteen panels one at
                            a time. */}
                        {!open && c.description.trim() && (
                          <span className="hidden min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground sm:block">
                            {c.description}
                          </span>
                        )}
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-[var(--dur-fast)] ${open ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      <label
                        htmlFor={`include-${t.key}`}
                        className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground"
                      >
                        include
                        <input
                          id={`include-${t.key}`}
                          name={`include-${t.key}`}
                          type="checkbox"
                          checked={included[t.key]}
                          onChange={(e) =>
                            setIncluded((s) => ({
                              ...s,
                              [t.key]: e.target.checked,
                            }))
                          }
                        />
                      </label>
                    </div>
                    {open && included[t.key] && (
                      <div className="space-y-3 border-t border-border/60 px-4 py-3">
                        {/* Per-country OnlyFans link. Empty = the shared one
                            from Identity, which is the normal case; the
                            override is for a creator running a second account
                            (a free page, or one aimed at a market). */}
                        <Field
                          label="OnlyFans link for this country"
                          hint={
                            c.profileUrl.trim()
                              ? `Overrides the shared link. The handle shown here becomes @${
                                  deriveFromOnlyFansUrl(
                                    normalizeOnlyFansUrl(c.profileUrl.trim())
                                      .url,
                                  )?.handle ?? id.handle.trim()
                                } so the profile matches where it links.`
                              : `Leave empty to use ${id.profile_url.trim() || "the shared link above"}.`
                          }
                        >
                          <input
                            className={`${inputCls} ${
                              c.profileUrl.trim() &&
                              normalizeOnlyFansUrl(c.profileUrl.trim()).error
                                ? "input-error"
                                : ""
                            }`}
                            value={c.profileUrl}
                            onChange={(e) =>
                              setSiteCopy(t.key, { profileUrl: e.target.value })
                            }
                            placeholder={
                              id.profile_url.trim() || "https://onlyfans.com/…"
                            }
                          />
                        </Field>
                        <Field
                          label={`Description (${t.locale.lang}) — card text`}
                          required
                        >
                          <CountedTextarea
                            value={c.description}
                            onChange={(v) =>
                              setSiteCopy(t.key, { description: v })
                            }
                            max={200}
                            rows={2}
                          />
                        </Field>
                        <Field label="Short bio">
                          <CountedTextarea
                            value={c.bio}
                            onChange={(v) => setSiteCopy(t.key, { bio: v })}
                            max={300}
                            rows={2}
                          />
                        </Field>
                        <Field label="Long bio (profile page)">
                          <CountedTextarea
                            value={c.bioLong}
                            onChange={(v) => setSiteCopy(t.key, { bioLong: v })}
                            max={1200}
                            rows={4}
                          />
                        </Field>
                        {/* Real pickers, not free text: categories are
                            per-site rows in the taxonomy table, and city must
                            come from the curated registry or the profile
                            splits away from the indexable city page — the
                            Athens/Αθήνα failure. */}
                        <TaxonomyPickers
                          siteId={t.key}
                          categories={c.categories}
                          languages={c.languages}
                          onChange={(patch) => setSiteCopy(t.key, patch)}
                        />
                        <Field label="City">
                          <select
                            className={inputCls}
                            value={c.citySlug}
                            onChange={(e) => {
                              const slug = e.target.value;
                              if (slug === "-" || slug === "") {
                                setSiteCopy(t.key, {
                                  citySlug: slug,
                                  city: slug === "-" ? "-" : "",
                                });
                                return;
                              }
                              const entry = cities.find((x) => x.slug === slug);
                              setSiteCopy(t.key, {
                                citySlug: slug,
                                city: entry ? entry.name : "",
                              });
                            }}
                          >
                            <option value="">Select a city…</option>
                            <option value="-">Nationwide / undisclosed</option>
                            {cities.map((x) => (
                              <option key={x.slug} value={x.slug}>
                                {x.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Group>

          <Divider />

          {/* Verified moved to Identity (it is a claim about the person, not a
              publishing setting) and Free trial to pricing (it changes what
              the number beside it means, and the copy generator reads it — it
              used to sit ~2000px BELOW the button that consumes it, so
              generating first and flipping it after produced nineteen
              descriptions that never mention the trial). */}
          <Group title="Publish">
            <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
              <SwitchRow
                label="Visible on all selected sites"
                hint="Off = created hidden and shown on no site until you press Publish on each country in the list."
                checked={visible}
                onChange={setVisible}
                last
              />
            </div>
          </Group>
        </div>

        {/* OUTSIDE the scroll container above. It used to be the last child of
            it, so pressing Create at the bottom of the modal painted the error
            hundreds of pixels away in a region the operator wasn't looking at
            — the visible result of the primary action was nothing at all. */}
        {err && (
          <div
            role="alert"
            className="mx-5 mb-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive"
          >
            {err}
          </div>
        )}

        <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-4">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={saving}
            onClick={requestClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            // `writing` too: the toast tells the operator to read the copy
            // before saving, while four workers are still mutating it.
            disabled={saving || !!writing}
            onClick={save}
          >
            {saving
              ? "Creating…"
              : `Create in ${includedCount} ${includedCount === 1 ? "country" : "countries"}`}
          </button>
        </div>
      </div>
      {dialog}
    </div>
  );
}
