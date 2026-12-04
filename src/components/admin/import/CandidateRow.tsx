import { useMemo } from "react";
import {
  AlertTriangle,
  Check,
  ExternalLink,
  Heart,
  Loader2,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Field, inputCls } from "@/components/admin/form-primitives";
import { MultiSelect } from "@/components/MultiSelect";
import { useCategoriesForSite } from "@/lib/useTaxonomies";
import { citiesForTenant } from "@/tenants/cities";
import { TENANTS } from "@/tenants";
import {
  MIN_SUBSCRIBERS,
  blockFor,
  shortCount,
  type Candidate,
} from "@/lib/admin/import";
import { Chevron } from "./Panel";

/**
 * One candidate: a compact row that expands into the review form.
 *
 * Every candidate used to render its whole form at once. With a hundred and
 * more in the queue that was a page you scrolled rather than a queue you
 * worked: the decision on a row is "is this a real creator worth listing",
 * which is answered by the avatar, the handle and the stats — and only then is
 * a form worth opening.
 */

export type Draft = {
  siteId: string;
  citySlug: string;
  description: string;
  bio: string;
  bioLong: string;
  categories: string[];
};

const LIVE_TENANTS = Object.values(TENANTS).filter((t) => t.live);

function CategoryPicker({
  siteId,
  values,
  onChange,
}: {
  siteId: string;
  values: string[];
  onChange: (v: string[]) => void;
}) {
  const catsQ = useCategoriesForSite(siteId || null);
  const options = useMemo(
    () => (catsQ.data ?? []).map((t) => ({ value: t.label, label: t.label })),
    [catsQ.data],
  );
  return (
    <MultiSelect
      label="Categories"
      values={values}
      options={options}
      onChange={onChange}
      loading={catsQ.isLoading}
    />
  );
}

export function CandidateRow({
  candidate: c,
  draft: d,
  open,
  busy,
  writing,
  onToggle,
  onDraft,
  onApprove,
  onReject,
}: {
  candidate: Candidate;
  draft: Draft;
  open: boolean;
  busy: boolean;
  writing: boolean;
  onToggle: () => void;
  onDraft: (patch: Partial<Draft>) => void;
  onApprove: () => void;
  onReject: () => void;
}) {
  const block = blockFor(c);
  const hasCopy = !!(d.bio || d.bioLong || d.categories.length);
  const written = !!d.description.trim();

  return (
    <li className={block ? "bg-muted/20" : undefined}>
      {/* Summary row. The whole strip toggles, so the hit target is the row
          rather than a chevron the size of a fingernail. */}
      <div className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          {c.avatar_url ? (
            <img
              src={c.avatar_url}
              alt=""
              className="h-10 w-10 shrink-0 rounded-lg object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-10 w-10 shrink-0 rounded-lg bg-muted" />
          )}

          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span className="truncate text-sm font-semibold text-foreground">
                {c.name || c.handle}
              </span>
              {c.target_site_id && (
                <span className="microlabel shrink-0 uppercase text-muted-foreground">
                  {c.target_site_id}
                </span>
              )}
            </span>
            <span className="caption block truncate">@{c.handle}</span>
          </span>

          {/* Stats decide the row, so they sit in the summary rather than
              behind the disclosure. */}
          <span className="caption stat hidden shrink-0 items-center gap-3 sm:flex">
            <span
              className={`inline-flex items-center gap-1 ${block?.kind === "floor" ? "text-[var(--warning)]" : ""}`}
              title={`${c.subscribers_count ?? "no"} subscribers`}
            >
              <Users className="h-3 w-3" aria-hidden />
              {shortCount(c.subscribers_count)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3 w-3" aria-hidden />
              {shortCount(c.likes_count)}
            </span>
            {c.price != null && <span>${c.price}</span>}
          </span>

          <Chevron open={open} />
        </button>

        {c.profile_url && (
          <a
            href={c.profile_url}
            target="_blank"
            rel="noreferrer noopener"
            className="caption inline-flex shrink-0 items-center gap-1 underline underline-offset-2"
            onClick={(e) => e.stopPropagation()}
          >
            open <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Blocked candidates never open a form: there is no edit that makes
          them importable, so the row states the reason and offers dismissal. */}
      {block ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-border/60 px-4 py-2.5 text-sm">
          <AlertTriangle
            className="h-4 w-4 shrink-0 text-[var(--warning)]"
            aria-hidden
          />
          <span className="min-w-0 flex-1 text-muted-foreground">
            {block.kind === "collision" ? (
              <>
                Already listed on{" "}
                <strong className="uppercase text-foreground">
                  {block.siteId}
                </strong>{" "}
                as {block.name}. Rosters are disjoint across the network, so
                this cannot be added again.
              </>
            ) : (
              <>
                {block.subscribers === null
                  ? "The scraper reported no subscriber count"
                  : `${block.subscribers} subscribers`}{" "}
                — under the {MIN_SUBSCRIBERS}-subscriber floor for a listing.
              </>
            )}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm shrink-0"
            disabled={busy}
            onClick={onReject}
          >
            Dismiss
          </button>
        </div>
      ) : (
        open && (
          <div className="grid gap-3 border-t border-border/60 bg-muted/20 px-4 py-4 sm:grid-cols-3">
            <Field label="Country" required>
              <select
                className={inputCls}
                value={d.siteId}
                onChange={(e) =>
                  onDraft({ siteId: e.target.value, citySlug: "" })
                }
              >
                <option value="">Select…</option>
                {LIVE_TENANTS.map((t) => (
                  <option key={t.key} value={t.key}>
                    {t.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="City">
              <select
                className={inputCls}
                value={d.citySlug}
                disabled={!d.siteId}
                onChange={(e) => onDraft({ citySlug: e.target.value })}
              >
                <option value="">Select…</option>
                <option value="-">Nationwide / undisclosed</option>
                {d.siteId &&
                  citiesForTenant(d.siteId).map((x) => (
                    <option key={x.slug} value={x.slug}>
                      {x.name}
                    </option>
                  ))}
              </select>
            </Field>

            {/* Regenerate, offered only once there is something to replace —
                before that the primary button is the way in, so there are
                never two buttons doing one thing. */}
            <div className="flex items-end">
              {hasCopy && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm w-full"
                  disabled={writing || busy}
                  onClick={onApprove}
                >
                  {writing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  Rewrite
                </button>
              )}
            </div>

            {c.bio && (
              <div className="sm:col-span-3">
                <p className="caption">
                  <span className="microlabel mr-1.5">Scraped bio</span>
                  {c.bio}
                </p>
              </div>
            )}

            <div className="sm:col-span-3">
              <Field
                label="Description"
                required
                hint="Card + meta text, in the country's own language. Written for you on the first click, then edited here — never the scraped bio, which is the creator's own marketing copy."
              >
                <textarea
                  rows={3}
                  className="textarea"
                  value={d.description}
                  onChange={(e) => onDraft({ description: e.target.value })}
                />
              </Field>
            </div>

            {hasCopy && (
              <div className="grid gap-3 sm:col-span-3 sm:grid-cols-2">
                <Field label="Short bio">
                  <input
                    className={inputCls}
                    value={d.bio}
                    onChange={(e) => onDraft({ bio: e.target.value })}
                  />
                </Field>
                <CategoryPicker
                  siteId={d.siteId}
                  values={d.categories}
                  onChange={(categories) => onDraft({ categories })}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Profile text"
                    hint="The longer copy on the profile page itself."
                  >
                    <textarea
                      rows={5}
                      className="textarea"
                      value={d.bioLong}
                      onChange={(e) => onDraft({ bioLong: e.target.value })}
                    />
                  </Field>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 sm:col-span-3">
              {/* One primary action that advances: first click writes the
                  copy, second saves the profile. */}
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={busy || writing}
                onClick={onApprove}
              >
                {writing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : written ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {written ? "Approve (hidden)" : "Write copy"}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={busy}
                onClick={onReject}
              >
                <X className="h-4 w-4" /> Reject
              </button>
              {!written && (
                <span className="caption">
                  Writes the description, bio and categories in{" "}
                  {d.siteId
                    ? (TENANTS[d.siteId]?.name ?? d.siteId)
                    : "the chosen country"}
                  &rsquo;s language — then approve to save.
                </span>
              )}
            </div>
          </div>
        )
      )}
    </li>
  );
}
