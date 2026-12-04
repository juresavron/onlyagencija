import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Pencil,
  MoreHorizontal,
  BarChart3,
  Eye,
  EyeOff,
  Link2,
  ExternalLink,
  BadgeCheck,
  Flame,
  Sparkles,
  Trash2,
  Check as CheckIcon,
  Inbox,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { copyLink } from "@/lib/clipboard";
import {
  type BulkField,
  type CreatorRow,
  type CreatorStats,
  type CreatorSortKey as SortKey,
  type CreatorSortDir as SortDir,
  useToggleCreatorField,
  publicCreatorPath,
  publicCreatorUrl,
} from "@/lib/admin/creators";
import {
  headerState,
  pruneSelection,
  selectRange,
  toggleAll,
  toggleId,
} from "@/lib/admin/selection";
import { BulkActionBar } from "@/components/admin/BulkActionBar";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { formatPrice } from "@/lib/format";

const NUM = new Intl.NumberFormat("en-GB");

/** `aria-sort` takes the direction words, not asc/desc. */
const ARIA_SORT = { asc: "ascending", desc: "descending" } as const;

export function CreatorsTable({
  rows,
  statsMap,
  isLoading,
  onEdit,
  onDelete,
  allCount,
  sortKey,
  sortDir,
  onSort,
  onBulkField,
  onBulkDelete,
  bulkBusy = false,
}: {
  rows: CreatorRow[];
  statsMap: Map<string, CreatorStats>;
  isLoading: boolean;
  onEdit: (c: CreatorRow) => void;
  onDelete: (id: string, name: string) => void;
  allCount?: number;
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey, direction: SortDir) => void;
  /** Bulk handlers live in the route, which owns the mutations and the
   *  confirmation dialog. Selection is limited to the current page. */
  onBulkField?: (rows: CreatorRow[], field: BulkField, value: boolean) => void;
  onBulkDelete?: (rows: CreatorRow[]) => void;
  bulkBusy?: boolean;
}) {
  const toggle = useToggleCreatorField();
  const { siteId } = useSiteSwitcher();
  // Rows are mixed-site only when the switcher is on "All sites".
  const showSiteBadge = !siteId;
  const [selection, setSelection] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  // The row a shift-click measures from.
  const anchorRef = useRef<string | null>(null);
  const bulkEnabled = !!onBulkField && !!onBulkDelete;

  function toggleSort(key: SortKey) {
    const direction =
      key === sortKey
        ? sortDir === "asc"
          ? "desc"
          : "asc"
        : key === "name" || key === "city"
          ? "asc"
          : "desc";
    onSort(key, direction);
  }

  const orderedIds = useMemo(() => rows.map((c) => c.id), [rows]);

  /**
   * A selection outlives the rows it was made against — change the filter, run
   * a search, or refetch after someone else's edit and the ids remain. Acting
   * on rows the operator can no longer see is the difference between deleting
   * four profiles and deleting nine, so the selection is pruned to what is on
   * screen whenever the list changes.
   */
  useEffect(() => {
    setSelection((prev) => {
      const next = pruneSelection(prev, orderedIds);
      return next.size === prev.size ? prev : next;
    });
  }, [orderedIds]);

  // Esc is the universal "never mind" for a selection, and the bar says so.
  useEffect(() => {
    if (selection.size === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelection(new Set());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selection.size]);

  const selectedRows = useMemo(
    () => rows.filter((c) => selection.has(c.id)),
    [rows, selection],
  );

  function onRowSelect(id: string, shiftKey: boolean) {
    setSelection((prev) =>
      shiftKey && anchorRef.current
        ? selectRange(prev, orderedIds, anchorRef.current, id)
        : toggleId(prev, id),
    );
    anchorRef.current = id;
  }

  const allState = headerState(selection, orderedIds);

  if (isLoading) {
    return (
      <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 border-b border-border/60 px-5 py-4 last:border-b-0"
          >
            <div className="shimmer h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <div className="shimmer h-3.5 w-40 rounded" />
              <div className="shimmer h-3 w-24 rounded" />
            </div>
            <div className="shimmer h-3.5 w-16 rounded" />
            <div className="shimmer h-9 w-20 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="card-base p-10 text-center shadow-[var(--shadow-1)] md:p-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)] text-primary">
          <Inbox className="h-6 w-6" />
        </div>
        <div className="h3 mt-4">
          {allCount === 0 ? "No creators yet" : "No results"}
        </div>
        <p className="caption mt-1">
          {allCount === 0
            ? 'Create your first with "New creator".'
            : "No results — adjust your filters."}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile sort selector */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        <div className="flex items-center gap-2">
          {bulkEnabled && (
            <SelectBox
              state={allState}
              onToggle={() =>
                setSelection((prev) => toggleAll(prev, orderedIds))
              }
              label={
                allState === "all"
                  ? "Clear selection"
                  : `Select all ${rows.length} creators on this page`
              }
            />
          )}
          <div className="caption">
            {rows.length} {rows.length === 1 ? "creator" : "creators"}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <select
            value={`${sortKey}:${sortDir}`}
            onChange={(e) => {
              const [k, d] = e.target.value.split(":") as [SortKey, SortDir];
              onSort(k, d);
            }}
            className="h-9 rounded-lg border border-border bg-background px-2 text-xs text-foreground"
            aria-label="Sort"
          >
            <option value="name:asc">Name A→Z</option>
            <option value="name:desc">Name Z→A</option>
            <option value="city:asc">City A→Z</option>
            <option value="city:desc">City Z→A</option>
            <option value="price:desc">Highest price</option>
            <option value="price:asc">Lowest price</option>
            <option value="views:desc">Most views</option>
            <option value="views:asc">Fewest views</option>
          </select>
        </div>
      </div>

      {/* Mobile card list */}
      <div className="space-y-2.5 md:hidden">
        {rows.map((c) => {
          const s = statsMap.get(c.id);
          const views = s?.views ?? 0;
          const clicks = s?.clicks_total ?? 0;
          return (
            <div
              key={c.id}
              className={`card-base p-3 shadow-[var(--shadow-1)] ${
                selection.has(c.id)
                  ? "border-primary/50 bg-[var(--primary-soft)]"
                  : ""
              } ${c.is_visible ? "" : "opacity-60"}`}
            >
              <div className="flex items-start gap-3">
                {bulkEnabled && (
                  <span className="pt-3">
                    <SelectBox
                      state={selection.has(c.id) ? "all" : "none"}
                      onToggle={(shift) => onRowSelect(c.id, shift)}
                      label={`Select ${c.name}`}
                    />
                  </span>
                )}
                <CreatorAvatar c={c} sizeClass="h-11 w-11" />
                <div className="min-w-0 flex-1">
                  <NameWithBadges
                    c={c}
                    nameClass="truncate text-sm font-semibold text-foreground"
                  />
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    {showSiteBadge && (
                      <span className="tag shrink-0">{c.site_id}</span>
                    )}
                    <span className="truncate">
                      {c.city} · {c.handle}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                    <PriceCell
                      c={c}
                      badgeClass="microlabel inline-flex items-center rounded-full bg-[var(--success)]/15 px-2 py-0.5 text-[var(--success)]"
                    />
                    <span className="text-muted-foreground">·</span>
                    <span className="stat truncate text-muted-foreground">
                      {NUM.format(views)} views · {NUM.format(clicks)}{" "}
                      {clicks === 1 ? "click" : "clicks"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-2.5">
                <button
                  type="button"
                  onClick={() => onEdit(c)}
                  className="btn btn-secondary btn-sm flex-1"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <RowActionsMenu c={c} onDelete={onDelete} toggle={toggle} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="card-base hidden overflow-hidden shadow-[var(--shadow-1)] md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="microlabel border-b border-border bg-muted/40 text-left">
              <tr>
                {bulkEnabled && (
                  <th className="w-10 pl-5 pr-0">
                    <SelectBox
                      state={allState}
                      onToggle={() =>
                        setSelection((prev) => toggleAll(prev, orderedIds))
                      }
                      label={
                        allState === "all"
                          ? "Clear selection"
                          : `Select all ${rows.length} creators on this page`
                      }
                    />
                  </th>
                )}
                <th
                  className="px-5 py-3"
                  aria-sort={sortKey === "name" ? ARIA_SORT[sortDir] : "none"}
                >
                  <SortBtn
                    label="Creator"
                    k="name"
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onClick={toggleSort}
                  />
                </th>
                <th
                  className="px-5 py-3"
                  aria-sort={sortKey === "city" ? ARIA_SORT[sortDir] : "none"}
                >
                  <SortBtn
                    label="City"
                    k="city"
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onClick={toggleSort}
                  />
                </th>
                <th
                  className="px-5 py-3 text-right"
                  aria-sort={sortKey === "price" ? ARIA_SORT[sortDir] : "none"}
                >
                  <SortBtn
                    label="Price"
                    k="price"
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onClick={toggleSort}
                    align="right"
                  />
                </th>
                <th
                  className="px-5 py-3 text-right"
                  aria-sort={sortKey === "views" ? ARIA_SORT[sortDir] : "none"}
                >
                  <SortBtn
                    label="Performance"
                    k="views"
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onClick={toggleSort}
                    align="right"
                  />
                </th>
                <th className="px-5 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const s = statsMap.get(c.id);
                const views = s?.views ?? 0;
                const clicks = s?.clicks_total ?? 0;
                const picked = selection.has(c.id);
                return (
                  <tr
                    key={c.id}
                    data-selected={picked || undefined}
                    className={`border-b border-border/60 transition-colors last:border-b-0 hover:bg-muted/30 ${
                      picked ? "bg-[var(--primary-soft)]" : ""
                    } ${c.is_visible ? "" : "opacity-60"}`}
                  >
                    {bulkEnabled && (
                      <td className="w-10 pl-5 pr-0">
                        <SelectBox
                          state={picked ? "all" : "none"}
                          onToggle={(shift) => onRowSelect(c.id, shift)}
                          label={`Select ${c.name}`}
                        />
                      </td>
                    )}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <CreatorAvatar c={c} sizeClass="h-10 w-10" />
                        <div className="min-w-0">
                          <NameWithBadges
                            c={c}
                            nameClass="truncate font-semibold text-foreground"
                            withLabels
                          />
                          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            {showSiteBadge && (
                              <span className="tag shrink-0">{c.site_id}</span>
                            )}
                            <span className="truncate">{c.handle}</span>
                            {!c.is_visible && (
                              <span className="tag shrink-0">Hidden</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {c.city}
                    </td>
                    <td className="stat px-5 py-4 text-right">
                      <PriceCell
                        c={c}
                        badgeClass="microlabel inline-flex items-center rounded-full bg-[var(--success)]/15 px-2.5 py-0.5 text-[var(--success)]"
                        showFull
                      />
                    </td>
                    <td className="stat px-5 py-4 text-right">
                      <div
                        className="flex flex-col items-end leading-tight"
                        title={`OF ${s?.clicks_onlyfans ?? 0} · IG ${s?.clicks_instagram ?? 0} · TT ${s?.clicks_tiktok ?? 0}`}
                      >
                        <span className="font-semibold text-foreground">
                          {NUM.format(views)}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {NUM.format(clicks)}{" "}
                          {clicks === 1 ? "click" : "clicks"}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(c)}
                          className="btn btn-secondary btn-sm"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <RowActionsMenu
                          c={c}
                          onDelete={onDelete}
                          toggle={toggle}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {bulkEnabled && (
        <BulkActionBar
          selected={selectedRows}
          onClear={() => setSelection(new Set())}
          onField={(field, value) => onBulkField!(selectedRows, field, value)}
          onDelete={() => onBulkDelete!(selectedRows)}
          busy={bulkBusy}
        />
      )}
    </>
  );
}

function RowActionsMenu({
  c,
  onDelete,
  toggle,
}: {
  c: CreatorRow;
  onDelete: (id: string, name: string) => void;
  toggle: ReturnType<typeof useToggleCreatorField>;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          aria-label="More actions"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuItem asChild>
          <Link to="/admin/analytics/$creatorId" params={{ creatorId: c.id }}>
            <BarChart3 className="h-4 w-4" /> Analytics
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a
            href={publicCreatorPath(c.site_id, c.slug)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Eye className="h-4 w-4" /> View profile
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            copyLink(publicCreatorUrl(c.site_id, c.slug), "Profile link copied")
          }
        >
          <Link2 className="h-4 w-4" /> Copy profile link
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            copyLink(
              publicCreatorUrl(c.site_id, c.slug, "ig"),
              "Instagram link copied",
            )
          }
        >
          <SiInstagram className="h-4 w-4" /> Copy Instagram link
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            copyLink(
              publicCreatorUrl(c.site_id, c.slug, "tt"),
              "TikTok link copied",
            )
          }
        >
          <SiTiktok className="h-4 w-4" /> Copy TikTok link
        </DropdownMenuItem>
        {c.profile_url && (
          <DropdownMenuItem asChild>
            <a href={c.profile_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" /> Open profile
            </a>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="microlabel">Status</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() =>
            toggle.mutate({ id: c.id, field: "verified", value: !c.verified })
          }
        >
          <BadgeCheck className="h-4 w-4" /> Verified
          {c.verified && (
            <CheckIcon className="ml-auto h-3.5 w-3.5 text-primary" />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            toggle.mutate({
              id: c.id,
              field: "free_trial",
              value: !c.free_trial,
            })
          }
        >
          <Sparkles className="h-4 w-4" /> Free trial
          {c.free_trial && (
            <CheckIcon className="ml-auto h-3.5 w-3.5 text-primary" />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            toggle.mutate({
              id: c.id,
              field: "is_visible",
              value: !c.is_visible,
            })
          }
        >
          {c.is_visible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
          {c.is_visible ? "Hide" : "Show"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onDelete(c.id, c.name)}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SortBtn({
  label,
  k,
  sortKey,
  sortDir,
  onClick,
  align = "left",
}: {
  label: string;
  k: SortKey;
  sortKey: SortKey;
  sortDir: SortDir;
  onClick: (k: SortKey) => void;
  align?: "left" | "right";
}) {
  const active = sortKey === k;
  return (
    <button
      onClick={() => onClick(k)}
      className={`group inline-flex items-center gap-1 transition-colors hover:text-foreground ${active ? "text-foreground" : ""} ${align === "right" ? "flex-row-reverse" : ""}`}
    >
      {label}
      {active ? (
        sortDir === "asc" ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )
      ) : (
        <ArrowDown className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-40" />
      )}
    </button>
  );
}

/** Avatar (image or initials fallback) with the visibility status dot. Shared by
 * the mobile card and the desktop row — only the square size differs. */
function CreatorAvatar({
  c,
  sizeClass,
}: {
  c: Pick<CreatorRow, "image" | "name" | "is_visible">;
  sizeClass: string;
}) {
  return (
    <div className="relative shrink-0">
      {c.image ? (
        <img
          src={c.image}
          alt=""
          className={`${sizeClass} rounded-full object-cover ring-1 ring-border`}
        />
      ) : (
        <div
          className={`flex ${sizeClass} items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground ring-1 ring-border`}
        >
          {c.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <span
        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-card ${c.is_visible ? "bg-[var(--success)]" : "bg-muted-foreground/40"}`}
        aria-label={c.is_visible ? "Visible" : "Hidden"}
      />
    </div>
  );
}

/** Name + verified/trending icons. The desktop row labels the icons; the mobile
 * card omits the labels. `nameClass` carries the per-path text sizing. */
function NameWithBadges({
  c,
  nameClass,
  withLabels,
}: {
  c: Pick<CreatorRow, "name" | "verified" | "trending">;
  nameClass: string;
  withLabels?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={nameClass}>{c.name}</span>
      {c.verified && (
        <BadgeCheck
          className="h-4 w-4 shrink-0 text-[var(--verified)]"
          aria-label={withLabels ? "Verified" : undefined}
        />
      )}
      {c.trending && (
        <Flame
          className="h-3.5 w-3.5 shrink-0 text-[var(--warning)]"
          aria-label={withLabels ? "Trending" : undefined}
        />
      )}
    </div>
  );
}

/** Price, or the "Free" badge for free-trial creators. The desktop row
 * (`showFull`) also renders the struck-through full price. */
function PriceCell({
  c,
  badgeClass,
  showFull,
}: {
  c: Pick<CreatorRow, "free_trial" | "price" | "price_full" | "site_id">;
  badgeClass: string;
  showFull?: boolean;
}) {
  if (c.free_trial) {
    return <span className={badgeClass}>Free</span>;
  }
  const price = (
    <span className="font-semibold text-foreground">
      {formatPrice(Number(c.price))}
    </span>
  );
  if (!showFull) return price;
  return (
    <div className="flex flex-col items-end leading-tight">
      {price}
      {c.price_full && Number(c.price_full) > Number(c.price) && (
        <span className="text-[10px] font-medium text-muted-foreground line-through">
          {formatPrice(Number(c.price_full))}
        </span>
      )}
    </div>
  );
}

/**
 * Row / header select box.
 *
 * A real `<input type="checkbox">` rather than a styled div: it is the one
 * control here that has to survive a screen reader, `indeterminate` has no HTML
 * attribute (only the DOM property, hence the ref), and shift-click range
 * selection needs the native event's modifier key.
 */
function SelectBox({
  state,
  onToggle,
  label,
}: {
  state: "none" | "some" | "all";
  onToggle: (shiftKey: boolean) => void;
  label: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = state === "some";
  }, [state]);
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={state === "all"}
      aria-label={label}
      onChange={() => {}}
      onClick={(e) => onToggle(e.shiftKey)}
      className="h-4 w-4 shrink-0 cursor-pointer accent-[var(--primary)]"
    />
  );
}
