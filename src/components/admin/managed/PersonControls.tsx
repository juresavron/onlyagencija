import { useState } from "react";
import { toast } from "sonner";
import { Eye, Loader2, Plus, Tag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PriceFields } from "@/components/admin/creator-form/PriceFields";
import { inputCls } from "@/components/admin/form-primitives";
import { formatPrice } from "@/lib/format";
import { LIVE_TENANTS } from "@/components/admin/managed/tenants";
import { type RosterStatus } from "@/lib/admin/managed";
import {
  priceSpread,
  normalizeDiscount,
  discountPct,
} from "@/lib/admin/managed-price";
import {
  emptyCreator,
  humanizePgError,
  slugConflictExists,
  type CreatorRow,
} from "@/lib/admin/creators";
import { TENANTS } from "@/tenants";

/**
 * The person-level controls in a managed creator's card header.
 *
 * Everything here writes to EVERY country row at once, because everything here
 * is one fact about one woman — her price, her subscriber count, which markets
 * she is on. The per-country form is the wrong place for all of them: it would
 * ask the same question twenty-five times and let the answers drift.
 */

/**
 * "New subs" — the operator-reported new-subscriber count that drives the
 * live-activity "subscribed" card.
 *
 * This number does NOT come from the platform: OnlyFans exposes no
 * subscription data to us, so the only honest source is the figure you read
 * off the creator's own OnlyFans dashboard. Type what is actually there.
 *
 * It PERSISTS until changed — which is why the card states the count with no
 * timeframe ("4 people subscribed to Lara") rather than claiming it happened
 * today. Set it to 0 to turn the card off. The last-updated stamp is shown
 * below the input so a number nobody has touched in weeks is visible as such.
 *
 * Written to EVERY country row for this person: it is one fact about one
 * woman, not nineteen different facts.
 */
export function SubsToday({
  person,
  onDone,
}: {
  person: { handle: string; rows: CreatorRow[] };
  onDone: () => void;
}) {
  const current = person.rows[0]?.subs_recent ?? 0;
  const reportedAt = person.rows[0]?.subs_recent_at ?? null;
  const [value, setValue] = useState(String(current));
  const [saving, setSaving] = useState(false);

  // The number persists until changed, so nothing expires it — but a count
  // nobody has touched in days is worth flagging to the operator (only here,
  // never to visitors).
  const days = reportedAt
    ? Math.floor((Date.now() - new Date(reportedAt).getTime()) / 86_400_000)
    : null;
  const stale = current > 0 && days !== null && days >= 2;

  async function save() {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 10000) {
      toast.error("Enter the real count from her OnlyFans dashboard (0–10000)");
      setValue(String(current));
      return;
    }
    if (n === current) return;
    setSaving(true);
    const { error } = await supabase
      .from("creators")
      .update({ subs_recent: Math.round(n) })
      .in(
        "id",
        person.rows.map((r) => r.id),
      );
    setSaving(false);
    if (error) {
      toast.error(humanizePgError(error).message);
      setValue(String(current));
      return;
    }
    toast.success(
      n > 0
        ? `${person.rows[0].name}: showing ${n} new subscriber${n === 1 ? "" : "s"}`
        : `${person.rows[0].name}: subscriber card off`,
    );
    onDone();
  }

  return (
    <label className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
      <span className="text-right leading-tight">
        New subs
        {/* The card keeps showing this number until it is changed, so the
            operator needs to see how old it is at a glance. */}
        {current > 0 && days !== null && (
          <span
            className={`block text-[10px] ${
              stale ? "text-[var(--warning)]" : "opacity-70"
            }`}
          >
            {days === 0 ? "set today" : `set ${days}d ago`}
          </span>
        )}
      </span>
      <input
        type="number"
        min={0}
        max={10000}
        value={value}
        disabled={saving}
        onChange={(e) => setValue(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        aria-label={`New subscribers for ${person.rows[0].name} — real count from her OnlyFans dashboard`}
        title={
          stale
            ? `Set ${days} days ago and still showing on every site. Update it or set 0.`
            : "The real number from her OnlyFans dashboard. It keeps showing until you change it; 0 turns the card off."
        }
        className={`${inputCls} h-8 w-16 px-2 py-1 text-center text-sm ${
          stale ? "border-[var(--warning)]" : ""
        }`}
      />
    </label>
  );
}

/**
 * Publish every country whose copy is already written, in one action.
 *
 * The wizard deliberately creates all rows hidden and defers publishing to this
 * list, which is right — publishing is a judgement, and a blank card on a live
 * site is the one thing per-country copy exists to prevent. But the list only
 * offered that judgement one row at a time, so finishing a creator meant
 * twenty-five separate clicks, each with its own round trip. The predictable
 * result is a roster published on the countries the operator had patience for.
 *
 * This does NOT weaken the gate: it publishes exactly the rows the per-row
 * button would already allow (hidden AND a non-blank description), which is
 * `readyToPublish` and nothing else. Rows still needing copy are untouched and
 * stay named in the summary, so the button can never be the reason a blank
 * profile goes live.
 */
export function PublishReady({
  person,
  onDone,
}: {
  person: { rows: CreatorRow[]; status: RosterStatus<CreatorRow> };
  onDone: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const ready = person.status.readyToPublish;
  if (ready.length === 0) return null;

  async function publishAll() {
    setSaving(true);
    const { error } = await supabase
      .from("creators")
      .update({ is_visible: true })
      .in(
        "id",
        ready.map((r) => r.id),
      );
    setSaving(false);
    if (error) {
      toast.error(humanizePgError(error).message);
      return;
    }
    toast.success(
      `${person.rows[0].name} published on ${ready.length} ${ready.length === 1 ? "country" : "countries"}`,
    );
    onDone();
  }

  return (
    <button
      type="button"
      onClick={publishAll}
      disabled={saving}
      title={`Publish the ${ready.length} ${ready.length === 1 ? "country" : "countries"} whose copy is written: ${ready
        .map((r) => r.site_id)
        .join(", ")}`}
      className="btn btn-primary btn-sm shrink-0 disabled:opacity-70"
    >
      {saving ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Eye className="h-3.5 w-3.5" />
      )}
      Publish {ready.length} ready
    </button>
  );
}

/**
 * Subscription price and discount for EVERY market at once.
 *
 * Price is one fact about one woman, like the subscriber count above: OnlyFans
 * bills in USD and charges the same figure whoever is buying, so twenty-five
 * rows carrying twenty-five copies of it is storage, not per-market pricing.
 * Changing it meant opening each country's form in turn — twenty-five saves to
 * run one promotion, which in practice means the promotion runs on the three
 * countries the operator had patience for and silently not on the rest.
 *
 * Deliberately built on the SAME PriceFields control as the per-country form
 * and the creation wizard, rather than three inputs of its own. That control
 * already owns the part that is easy to get wrong: the price/full/discount trio
 * is circular, and a 0% pair stores price_full = price, which the profile then
 * refuses to draw (the strike-through needs price_full > price) and the data
 * gate rejects outright. A second implementation here would be a fourth place
 * for that bug to come back.
 *
 * MIXED VALUES are surfaced, never silently flattened. Rows can legitimately
 * drift — a country edited alone, or a row added by "Add country" while a
 * discount was running — and an operator who cannot see that is about to
 * overwrite prices they did not know differed.
 */
export function NetworkPrice({
  person,
  onDone,
}: {
  person: { handle: string; rows: CreatorRow[] };
  onDone: () => void;
}) {
  const rows = person.rows;
  const first = rows[0];
  const stored = priceSpread(rows);

  const [open, setOpen] = useState(false);
  const [price, setPrice] = useState(stored.price);
  const [priceFull, setPriceFull] = useState<number | null>(stored.priceFull);
  const [saving, setSaving] = useState(false);

  // Re-seed whenever the popover opens, so it always reflects what is stored
  // rather than an abandoned edit from a previous open.
  function openWith(next: boolean) {
    if (next) {
      setPrice(stored.price);
      setPriceFull(stored.priceFull);
    }
    setOpen(next);
  }

  async function save() {
    if (!Number.isFinite(price) || price < 0) {
      toast.error("Price must be a number of USD, 0 or more");
      return;
    }
    // PriceFields collapses a 0% pair to null on its own; this is the belt to
    // that braces, because the value can also arrive from a re-seed.
    const full = normalizeDiscount(price, priceFull);
    setSaving(true);
    const { error } = await supabase
      .from("creators")
      .update({ price, price_full: full })
      .in(
        "id",
        rows.map((r) => r.id),
      );
    setSaving(false);
    if (error) {
      toast.error(humanizePgError(error).message);
      return;
    }
    const pct = discountPct(price, full);
    toast.success(
      `${first.name}: ${formatPrice(price)}/mo${pct > 0 ? ` (−${pct}%)` : ""} on ${rows.length} ${rows.length === 1 ? "country" : "countries"}`,
    );
    setOpen(false);
    onDone();
  }

  return (
    <Popover open={open} onOpenChange={openWith}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title={
            stored.mixed
              ? "Countries currently have different prices — opening this sets one price everywhere"
              : "Set the subscription price and discount on every country at once"
          }
          className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors hover:bg-muted ${
            stored.mixed
              ? "border-[var(--warning)] text-[var(--warning)]"
              : "border-border text-muted-foreground"
          }`}
        >
          <Tag className="h-3.5 w-3.5" aria-hidden />
          {stored.mixed ? (
            "Mixed prices"
          ) : (
            <>
              {formatPrice(stored.price)}
              {stored.priceFull != null && stored.priceFull > stored.price && (
                <span className="line-through opacity-60">
                  {formatPrice(stored.priceFull)}
                </span>
              )}
            </>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[22rem] p-4">
        <p className="text-sm font-semibold text-foreground">
          Price on every country
        </p>
        <p className="caption mt-0.5">
          OnlyFans bills in USD, so this is one figure for all {rows.length}{" "}
          {rows.length === 1 ? "market" : "markets"}.
        </p>
        {stored.mixed && (
          <p className="mt-2 rounded-md bg-[var(--warning)]/10 px-2 py-1.5 text-xs text-[var(--warning)]">
            Countries currently differ. Saving replaces all {rows.length} with
            the value below.
          </p>
        )}
        <div className="mt-3">
          <PriceFields
            price={price}
            priceFull={priceFull}
            onChange={(p) => {
              if (p.price !== undefined) setPrice(p.price);
              if (p.priceFull !== undefined) setPriceFull(p.priceFull);
            }}
          />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn btn-secondary btn-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="btn btn-primary btn-sm disabled:opacity-70"
          >
            {saving ? "Saving…" : `Apply to ${rows.length}`}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * "Add country" — put an existing managed person on a country they are not on
 * yet.
 *
 * The wizard chooses countries at creation time and nothing could change that
 * afterwards, so entering a new market meant recreating the person (and
 * dropping one meant the SQL editor). This clones the IDENTITY from a row that
 * already exists — same slug, handle, link, images, price, stats, so the person
 * stays one person across the network — and deliberately leaves the per-country
 * copy EMPTY.
 *
 * Empty is the point: identical copy across sites is the duplicate-content
 * failure this whole feature is built to avoid, so the row is created hidden,
 * the list shows "No description — write one" in warning colour, and Publish
 * stays disabled until copy exists.
 */
export function AddCountry({
  person,
  onDone,
}: {
  person: { handle: string; rows: CreatorRow[] };
  onDone: () => void;
}) {
  const [adding, setAdding] = useState(false);
  const [value, setValue] = useState("");

  const missing = LIVE_TENANTS.filter(
    (t) => !person.rows.some((r) => r.site_id === t.key),
  );
  if (missing.length === 0) return null;

  async function add(key: string) {
    const t = TENANTS[key];
    const src = person.rows[0];
    if (!t || !src) return;
    setAdding(true);
    // The slug is shared across countries by design, but it must still be free
    // on the TARGET site — checking first turns a raw constraint error into a
    // sentence naming the country.
    try {
      if (await slugConflictExists(t.key, src.slug)) {
        setAdding(false);
        setValue("");
        toast.error(
          `The slug "${src.slug}" is already used on ${t.name}. Rename that listing first.`,
        );
        return;
      }
    } catch {
      // A failed pre-flight must not block the insert; the DB is still the
      // authority and humanizePgError explains whatever it rejects.
    }
    const { error } = await supabase.from("creators").insert({
      ...emptyCreator,
      site_id: t.key,
      slug: src.slug,
      name: src.name,
      handle: src.handle,
      profile_url: src.profile_url,
      image: src.image,
      cover: src.cover,
      age: src.age,
      joined: src.joined,
      price: src.price,
      price_full: src.price_full,
      free_trial: src.free_trial,
      subscribers: src.subscribers,
      likes: src.likes,
      posts: src.posts,
      media: src.media,
      response_time: src.response_time,
      instagram: src.instagram,
      tiktok: src.tiktok,
      telegram: src.telegram,
      verified: src.verified,
      description: "",
      bio: "",
      bio_long: "",
      categories: [],
      languages: [t.defaultCreatorLanguage],
      city: "-",
      city_slug: "",
      is_visible: false,
      is_managed: true,
      trending: true,
    });
    setAdding(false);
    setValue("");
    if (error) {
      toast.error(humanizePgError(error).message);
      return;
    }
    toast.success(
      `${src.name} added to ${t.name} — hidden until you write its copy and publish`,
    );
    onDone();
  }

  return (
    <label className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
      <span className="hidden sm:inline">Add country</span>
      <select
        className={`${inputCls} h-9 w-auto py-0 text-sm`}
        value={value}
        disabled={adding}
        aria-label={`Add ${person.rows[0]?.name ?? "creator"} to another country`}
        onChange={(e) => {
          const k = e.target.value;
          setValue(k);
          if (k) add(k);
        }}
      >
        <option value="">
          {adding ? "Adding…" : `${missing.length} available…`}
        </option>
        {missing.map((t) => (
          <option key={t.key} value={t.key}>
            {t.name}
          </option>
        ))}
      </select>
    </label>
  );
}
