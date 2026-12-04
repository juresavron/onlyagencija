import { useMemo, useState } from "react";
import { ChevronDown, Globe2 } from "lucide-react";
import { CountryRow } from "@/components/admin/managed/CountryRow";
import {
  RosterMeter,
  RosterFilterChips,
} from "@/components/admin/managed/RosterMeter";
import {
  AddCountry,
  NetworkPrice,
  PublishReady,
  SubsToday,
} from "@/components/admin/managed/PersonControls";
import {
  LIVE_TENANTS,
  LIVE_TENANT_IDS,
} from "@/components/admin/managed/tenants";
import {
  ROSTER_STATES,
  rosterStatus,
  rosterSummary,
  rosterFilters,
  rowsInState,
  type RosterState,
} from "@/lib/admin/managed";
import {
  duplicatesFor,
  type CopyField,
  type CopyRow,
} from "@/lib/admin/managed-copy";
import { type CreatorRow } from "@/lib/admin/creators";
import { TENANTS } from "@/tenants";

/**
 * One managed creator: who she is, how far across the network she has got, and
 * her country listings.
 *
 * The page used to render this inline as a header strip plus a flat list of
 * every country row. Two problems compounded. The header carried four controls
 * of wildly different frequency at identical weight, two of them claiming the
 * same auto margin; and the list was twenty-five rows with no way to narrow it,
 * so the three that needed work sat somewhere in the middle of twenty-two that
 * did not. Hence: a meter and a summary that state where the roster stands, a
 * filter row that can cut the list to exactly the rows in one state, and an
 * accordion that keeps one editor open at a time so the list stays navigable
 * while you write in it.
 */
export function PersonCard({
  person,
  duplicateIdx,
  onEditFull,
  onRemove,
  removingId,
  togglePendingId,
  onPublishToggle,
  onCopySaved,
  onRefresh,
}: {
  person: { handle: string; rows: CreatorRow[]; visibleCount: number };
  duplicateIdx: Map<string, Set<CopyField>>;
  onEditFull: (row: CreatorRow) => void;
  onRemove: (row: CreatorRow, siteName: string) => void;
  removingId: string | null;
  togglePendingId: string | null;
  onPublishToggle: (row: CreatorRow) => void;
  onCopySaved: (row: CreatorRow, patch: CopyRow) => void;
  onRefresh: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [filter, setFilter] = useState<RosterState | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const status = useMemo(
    () => rosterStatus(person.rows, LIVE_TENANT_IDS),
    [person.rows],
  );
  const filters = rosterFilters(status);
  const first = person.rows[0];

  // A filter the roster has grown out of — the last row needing copy was just
  // written — would otherwise leave an empty list and no way back.
  const active = filters.includes(filter as RosterState) ? filter : null;

  const visible = useMemo(() => {
    const rows = active ? rowsInState(status, active) : person.rows;
    return rows.slice().sort((a, b) => a.site_id.localeCompare(b.site_id));
  }, [active, status, person.rows]);

  return (
    <article className="card-base overflow-hidden shadow-[var(--shadow-1)]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3.5">
        {first.image ? (
          <img
            src={first.image}
            alt=""
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted">
            <Globe2 className="h-5 w-5 text-muted-foreground" aria-hidden />
          </div>
        )}

        <div className="min-w-0 flex-1 basis-48">
          <p className="truncate font-semibold text-foreground">{first.name}</p>
          <p className="caption truncate">
            @{person.handle} · {person.rows.length} of {LIVE_TENANTS.length}{" "}
            countries
          </p>
          <RosterMeter status={status} label={first.name} />
          {/* The four counts in the order the operator acts — what is live,
              what is one click away, what still needs writing, what does not
              exist yet — but ONLY while the card is shut. Open, the filter
              chips below say the same thing and are clickable, and printing
              both truncated the sentence at "17 not ad…". */}
          {collapsed && (
            <p
              className={`caption mt-1.5 ${
                person.visibleCount === 0
                  ? "font-medium text-[var(--warning-foreground)]"
                  : ""
              }`}
            >
              {rosterSummary(status)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {/* Sits first: it is the action a half-finished roster is actually
              waiting on. */}
          <PublishReady
            person={{ rows: person.rows, status }}
            onDone={onRefresh}
          />
          {/* Price and the subscriber count are network-wide facts like the
              roster itself, so they belong on the person, not inside
              twenty-five identical country forms. */}
          <NetworkPrice person={person} onDone={onRefresh} />
          <SubsToday person={person} onDone={onRefresh} />
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            aria-label={`${collapsed ? "Show" : "Hide"} ${first.name}'s countries`}
            title={`${collapsed ? "Show" : "Hide"} ${person.rows.length} countries`}
            className="btn btn-ghost btn-icon"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${collapsed ? "-rotate-90" : ""}`}
              aria-hidden
            />
          </button>
        </div>
      </div>

      {!collapsed && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-border/60 bg-muted/20 px-4 py-2">
            {filters.length > 0 ? (
              <RosterFilterChips
                status={status}
                available={filters}
                value={active}
                onChange={setFilter}
              />
            ) : (
              <p className="caption">
                {person.rows.length}{" "}
                {person.rows.length === 1 ? "country" : "countries"}
              </p>
            )}
            {/* The country roster is editable AFTER creation. The wizard picks
                countries once and the list could only hide/publish/edit, so
                adding a market later meant recreating the person and dropping
                one was impossible without the SQL editor. */}
            <AddCountry person={person} onDone={onRefresh} />
          </div>

          {visible.length === 0 ? (
            <p className="caption px-4 py-6 text-center">
              Nothing here —{" "}
              {ROSTER_STATES.find((s) => s.key === active)?.empty ??
                "no countries yet"}
              .
            </p>
          ) : (
            <ul className="divide-y divide-border/60">
              {visible.map((r, i) => {
                const next = visible[i + 1];
                return (
                  <CountryRow
                    key={r.id}
                    row={r}
                    siblings={person.rows}
                    duplicates={duplicatesFor(
                      duplicateIdx,
                      person.handle,
                      r.site_id,
                    )}
                    open={openId === r.id}
                    onOpenChange={(o) => setOpenId(o ? r.id : null)}
                    nextLabel={
                      next
                        ? (TENANTS[next.site_id]?.name ??
                          next.site_id.toUpperCase())
                        : null
                    }
                    onNext={() => setOpenId(next ? next.id : null)}
                    isPublishing={togglePendingId === r.id}
                    onPublishToggle={() => onPublishToggle(r)}
                    onEditFull={() => onEditFull(r)}
                    onRemove={() =>
                      onRemove(
                        r,
                        TENANTS[r.site_id]?.name ?? r.site_id.toUpperCase(),
                      )
                    }
                    removing={removingId === r.id}
                    onSaved={(patch) => onCopySaved(r, patch)}
                  />
                );
              })}
            </ul>
          )}
        </>
      )}
    </article>
  );
}
