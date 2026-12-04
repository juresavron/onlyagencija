import { useState } from "react";
import {
  type CreatorRow,
  RESPONSE_TIMES,
  normalizeOnlyFansUrl,
  deriveFromOnlyFansUrl,
  publicCreatorPath,
  emptyCreatorForSite,
} from "@/lib/admin/creators";
import {
  Group,
  Divider,
  Field,
  NumberInput,
  SwitchRow,
  CountedInput,
  CountedTextarea,
  inputCls,
} from "../form-primitives";
import { Flame } from "lucide-react";
import { TaxonomyPickers } from "./TaxonomyPickers";
import { PriceFields } from "./PriceFields";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { citiesForTenant } from "@/tenants/cities";
import { ImageUpload } from "@/components/ImageUpload";
import type { CropPreset } from "@/components/ImageCropper";
import { formatPrice } from "@/lib/format";

type Setter = <K extends keyof CreatorRow>(k: K, v: CreatorRow[K]) => void;

/** Site picker — required on create, immutable (display-only) on edit. */
function SiteField({
  f,
  set,
  isNew,
}: {
  f: CreatorRow;
  set: Setter;
  isNew: boolean;
}) {
  const { sites } = useSiteSwitcher();
  const current = sites.find((s) => s.id === f.site_id);

  if (!isNew) {
    return (
      <Field label="Site" hint="The site can't be changed after creation.">
        <input
          className={inputCls}
          value={current ? `${current.name} — ${current.domain}` : f.site_id}
          disabled
          readOnly
        />
      </Field>
    );
  }
  return (
    <Field label="Site" required hint="A profile belongs to one site.">
      <select
        required
        className="select"
        value={f.site_id}
        onChange={(e) => {
          const siteId = e.target.value;
          // Refresh the tenant-default language only while it is untouched.
          const prevDefault = emptyCreatorForSite(f.site_id || null).languages;
          const untouched =
            f.languages.length === 0 ||
            (f.languages.length === 1 && f.languages[0] === prevDefault[0]);
          set("site_id", siteId);
          if (untouched)
            set("languages", emptyCreatorForSite(siteId).languages);
        }}
      >
        <option value="" disabled>
          Select a site…
        </option>
        {sites.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} — {s.domain}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Discount % implied by a stored (price, price_full) pair; 0 when there is
 * no real full price. */
/**
 * Subscription price. The trio itself lives in PriceFields so the managed
 * wizard uses the same control rather than a second, weaker one — this is now
 * only the CreatorRow/Setter adapter around it.
 */
function PriceGroup({ f, set }: { f: CreatorRow; set: Setter }) {
  return (
    <Group title="Subscription price">
      <PriceFields
        price={f.price}
        priceFull={f.price_full}
        onChange={(p) => {
          if (p.price !== undefined) set("price", p.price);
          if (p.priceFull !== undefined) set("price_full", p.priceFull);
        }}
      />
    </Group>
  );
}

export function BasicTab({
  f,
  set,
  isNew,
  ofError,
  setOfError,
  previewSlug,
  slugTaken,
}: {
  f: CreatorRow;
  set: Setter;
  isNew: boolean;
  ofError: string | null;
  setOfError: (e: string | null) => void;
  previewSlug: string;
  slugTaken?: boolean;
}) {
  return (
    <div className="space-y-8">
      <Group title="Site">
        <SiteField f={f} set={set} isNew={isNew} />
      </Group>

      <Divider />

      <Group title="Identity">
        {/* The OnlyFans link comes first: pasting it prefills handle and
            name, so bulk manual entry starts from one paste. */}
        <Field
          label="OnlyFans link"
          required
          hint="Paste a full URL or just the username — handle and name fill in automatically."
        >
          <input
            className={inputCls}
            value={f.profile_url}
            onChange={(e) => {
              set("profile_url", e.target.value);
              if (ofError) setOfError(null);
            }}
            onBlur={(e) => {
              const { url, error } = normalizeOnlyFansUrl(e.target.value);
              setOfError(error);
              if (error) return;
              if (url !== e.target.value) set("profile_url", url);
              const derived = url ? deriveFromOnlyFansUrl(url) : null;
              if (derived) {
                if (!f.handle) set("handle", derived.handle);
                if (!f.name) set("name", derived.name);
              }
            }}
            placeholder="onlyfans.com/ana or @ana"
          />
          {ofError && <div className="field-error">{ofError}</div>}
        </Field>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Name" required>
            <input
              required
              className={inputCls}
              value={f.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Ana"
            />
          </Field>
          <Field label="Handle" required>
            <input
              required
              className={inputCls}
              value={f.handle}
              onChange={(e) => set("handle", e.target.value)}
              placeholder="@ana"
            />
          </Field>
        </div>
        <div className="caption mt-2">
          {publicCreatorPath(f.site_id || null, "").replace(/\/$/, "")}/
          <span className="font-mono text-foreground/70">
            {previewSlug || "…"}
          </span>
        </div>
        {slugTaken && (
          <div className="field-error mt-1">
            This URL slug is already used by another creator on this site —
            change the name or set a custom slug in Details.
          </div>
        )}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Instagram" hint="Username, without @.">
            <input
              className={inputCls}
              value={f.instagram}
              onChange={(e) => set("instagram", e.target.value)}
              placeholder="@anainstagram"
            />
          </Field>
          <Field label="TikTok" hint="Username, without @.">
            <input
              className={inputCls}
              value={f.tiktok}
              onChange={(e) => set("tiktok", e.target.value)}
              placeholder="@anatiktok"
            />
          </Field>
          <Field label="Telegram" hint="Username, without @.">
            <input
              className={inputCls}
              value={f.telegram}
              onChange={(e) => set("telegram", e.target.value)}
              placeholder="@anatelegram"
            />
          </Field>
        </div>
      </Group>

      <Divider />

      <Group title="Location & age">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* City is a PICKER over the tenant's curated registry, not free
              text. Typed English names (Athens, Cologne, Rome) used to be
              saved with English slugs while the registry held the local form
              (athina, koln, roma); nothing collided, so every affected site
              listed the same city twice and split its creators away from the
              indexable registry page. Display names stay in the local script
              — the slug is the transliterated registry value.
              "Nationwide" writes the undisclosed-location sentinel; a value
              already on the row that predates the registry stays selectable
              so editing an old creator never silently moves them. */}
          <Field label="City" required>
            <select
              required
              className={inputCls}
              value={f.city_slug || (f.city === "-" ? "-" : "")}
              onChange={(e) => {
                const slug = e.target.value;
                if (slug === "-") {
                  set("city", "-");
                  set("city_slug", "");
                  return;
                }
                const entry = citiesForTenant(f.site_id).find(
                  (c) => c.slug === slug,
                );
                set("city", entry ? entry.name : "");
                set("city_slug", entry ? entry.slug : "");
              }}
            >
              <option value="">Select a city…</option>
              <option value="-">Nationwide / undisclosed</option>
              {citiesForTenant(f.site_id).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
              {f.city_slug &&
                !citiesForTenant(f.site_id).some(
                  (c) => c.slug === f.city_slug,
                ) && (
                  <option value={f.city_slug}>
                    {f.city} (not in registry)
                  </option>
                )}
            </select>
          </Field>
          <Field label="Age" required>
            <NumberInput
              value={f.age}
              min={18}
              onChange={(n) => set("age", n)}
            />
          </Field>
          <Field label="Active since" required hint="Month and year">
            <input
              type="month"
              className={inputCls}
              value={f.joined}
              onChange={(e) => set("joined", e.target.value)}
            />
          </Field>
        </div>
      </Group>

      <Divider />

      <PriceGroup f={f} set={set} />

      <Divider />

      <Group title="Status">
        <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
          <SwitchRow
            label="Visible on the site"
            hint="Hidden profiles aren't publicly visible."
            checked={f.is_visible}
            onChange={(v) => set("is_visible", v)}
          />
          <SwitchRow
            label="Legacy verification flag"
            hint="Retained for administration. Public review badges require an independent identity check in Fact checks."
            checked={f.verified}
            onChange={(v) => set("verified", v)}
          />
          {/* The one exception to the network's disjoint-roster rule: every
              other creator belongs to exactly one country site, enforced by a
              unique index that rejects the insert. Managed profiles may be
              listed in every country — which is only safe while each country
              carries genuinely different name, description, bio and category
              copy. Identical copy across sites rebuilds the duplicate-content
              cluster that rule exists to prevent; managed_copy_audit() reports
              it if it happens. */}
          {/* Only surfaced on a profile that is ALREADY managed, so the
              switch reads as "this is a managed profile, and here is how to
              stop that" rather than an option on every ordinary creator.
              Managed profiles are created through the /admin/managed wizard —
              one person across 19 countries is 19 inserts with per-country
              copy, which a single-site form cannot express — so offering the
              flag here would only ever produce a half-made managed creator
              listed in exactly one country. */}
          {f.is_managed && (
            <SwitchRow
              label="Managed profile"
              hint="Listed in every country and always trending. Turning this off leaves this country's listing in place but drops the exemption — it will then clash with the same person on other sites."
              checked={f.is_managed}
              onChange={(v) => set("is_managed", v)}
            />
          )}
          {/* Trending is computed hourly from real engagement (see the
              refresh_trending() job), not set by hand — show it read-only. */}
          <div className="flex w-full items-center justify-between gap-4 border-b border-border bg-background px-4 py-3">
            <div className="min-w-0">
              <div className="text-sm font-medium text-foreground">
                Trending
              </div>
              <div className="caption mt-0.5">
                {f.is_managed
                  ? "Always on — managed profiles stay trending."
                  : "Automatic — ranked hourly by recent views & clicks."}
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[color-mix(in_oklab,var(--warning)_14%,transparent)] px-2 py-0.5 text-[11px] font-medium text-[var(--warning)]">
              <Flame className="h-3 w-3" aria-hidden />
              {f.trending ? "Trending now" : "Auto"}
            </span>
          </div>
          <SwitchRow
            label="Free trial"
            checked={f.free_trial}
            onChange={(v) => set("free_trial", v)}
            last
          />
        </div>
      </Group>
    </div>
  );
}

/**
 * Exported for the managed-creator wizard, which needs the SAME uploader:
 * a managed profile is an ordinary listing on 19 sites, so it cannot be the
 * one place in the admin where images are URL-paste only.
 */
export function UploadOrUrlField({
  value,
  onChange,
  folder,
  preset,
  previewClass,
  placeholder,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: "profiles" | "covers";
  preset: CropPreset;
  previewClass: string;
  placeholder: string;
}) {
  const [manual, setManual] = useState(false);
  return manual ? (
    <div className="space-y-2">
      <input
        className={inputCls}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setManual(false)}
        className="caption transition-colors duration-[var(--dur-fast)] hover:text-foreground"
      >
        ← Back to upload
      </button>
    </div>
  ) : (
    <>
      <ImageUpload
        label=""
        value={value}
        onChange={onChange}
        folder={folder}
        preset={preset}
        previewClass={previewClass}
      />
      <button
        type="button"
        onClick={() => setManual(true)}
        className="caption mt-2 transition-colors duration-[var(--dur-fast)] hover:text-foreground"
      >
        Paste a URL instead
      </button>
    </>
  );
}

export function MediaTab({ f, set }: { f: CreatorRow; set: Setter }) {
  return (
    <div className="space-y-8">
      <Group title="Profile image" required hint="Portrait, ideally 800×1000.">
        <UploadOrUrlField
          value={f.image}
          onChange={(url) => set("image", url)}
          folder="profiles"
          preset="profile"
          previewClass="h-40 w-32"
          placeholder="https://…"
        />
      </Group>

      <Divider />

      <Group title="Cover image" required hint="Wide, ideally 1600×600.">
        <UploadOrUrlField
          value={f.cover}
          onChange={(url) => set("cover", url)}
          folder="covers"
          preset="cover"
          previewClass="h-24 w-64"
          placeholder="https://…"
        />
      </Group>
    </div>
  );
}

export function DetailsTab({
  f,
  set,
  setF,
  previewSlug,
}: {
  f: CreatorRow;
  set: Setter;
  setF: (updater: (p: CreatorRow) => CreatorRow) => void;
  previewSlug: string;
}) {
  return (
    <div className="space-y-8">
      <Group title="Statistics">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label="Subscribers"
            hint={'e.g. 12.4k or 1.2M — leave empty to show "Undisclosed".'}
          >
            <input
              className={inputCls}
              value={f.subscribers}
              onChange={(e) => set("subscribers", e.target.value)}
              placeholder="Undisclosed"
            />
          </Field>
          <Field label="Likes" required hint="e.g. 340k">
            <input
              className={inputCls}
              value={f.likes}
              onChange={(e) => set("likes", e.target.value)}
              placeholder="340k"
            />
          </Field>
          <Field
            label="Response time"
            hint="Leave unknown unless an official source supports this claim; add its independent check in Fact checks."
          >
            <select
              className="select"
              value={
                RESPONSE_TIMES.includes(
                  f.response_time as (typeof RESPONSE_TIMES)[number],
                )
                  ? f.response_time
                  : ""
              }
              onChange={(e) => set("response_time", e.target.value)}
            >
              <option value="">Unknown / not checked</option>
              {RESPONSE_TIMES.map((rt) => (
                <option key={rt} value={rt}>
                  {rt}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Posts" required hint="Total posts.">
            <NumberInput
              suffix="posts"
              value={f.posts}
              onChange={(n) => set("posts", n)}
            />
          </Field>
          <Field label="Media" required hint="Photos and videos.">
            <NumberInput
              suffix="items"
              value={f.media}
              onChange={(n) => set("media", n)}
            />
          </Field>
        </div>
      </Group>

      <Divider />

      <Group
        title="Categories & languages"
        required
        hint="Categories show on the card and profile and power filtering."
      >
        <TaxonomyPickers
          siteId={f.site_id || null}
          categories={f.categories}
          languages={f.languages}
          onChange={(patch) => setF((p) => ({ ...p, ...patch }))}
        />
      </Group>

      <Divider />

      <Group title="Slug">
        <Field label="URL slug" hint="Leave blank to auto-generate.">
          <input
            className={inputCls}
            value={f.slug}
            placeholder={previewSlug}
            onChange={(e) => set("slug", e.target.value)}
          />
        </Field>
      </Group>
    </div>
  );
}

export function SeoTab({ f, set }: { f: CreatorRow; set: Setter }) {
  return (
    <div className="space-y-8">
      <Group
        title="Descriptions"
        hint="Use keywords (city, category) for better SEO."
      >
        <div className="space-y-4">
          <Field
            label="Short bio"
            required
            hint="One sentence, shown under the name."
          >
            <CountedInput
              value={f.bio}
              onChange={(v) => set("bio", v)}
              max={140}
            />
          </Field>
          <Field label="Description (card)" required>
            <CountedTextarea
              value={f.description}
              onChange={(v) => set("description", v)}
              max={280}
              rows={2}
            />
          </Field>
          <Field label="Long bio (profile)" required>
            <CountedTextarea
              value={f.bio_long}
              onChange={(v) => set("bio_long", v)}
              max={1200}
              rows={6}
            />
          </Field>
        </div>
      </Group>
    </div>
  );
}
