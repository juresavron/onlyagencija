import {
  invalidateCreatorEvidence,
  validateCreatorEvidence,
} from "@/lib/creator-evidence";
import { EvidenceTab } from "./EvidenceTab";
import { profileCopyConflicts } from "@/lib/profile-copy-check";
import { useSessionDraft } from "@/hooks/useSessionDraft";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useConfirm } from "@/hooks/useConfirm";
import {
  normalizeInstagram,
  normalizeTiktok,
  normalizeTelegram,
} from "@/lib/socialLinks";
import {
  type CreatorRow,
  slugify,
  normalizeOnlyFansUrl,
  emptyCreatorForSite,
  slugConflictExists,
  useSlugConflict,
  humanizePgError,
} from "@/lib/admin/creators";
import { BasicTab, MediaTab, DetailsTab, SeoTab } from "./CreatorFormTabs";
import { missingRequiredFields } from "@/lib/admin/creator-required";

const TAB_SUBTITLES: Record<string, string> = {
  basic: "Identity, location, price, and status.",
  media: "Profile and cover image.",
  details: "Statistics and classification.",
  seo: "Card and profile copy.",
  evidence: "Independent source checks for each published fact.",
};

const TABS = [
  { k: "basic", l: "Basics" },
  { k: "media", l: "Media" },
  { k: "details", l: "Details" },
  { k: "seo", l: "Content & SEO" },
  { k: "evidence", l: "Fact checks" },
] as const;

type TabKey = (typeof TABS)[number]["k"];

export function CreatorForm({
  row,
  isNew,
  onClose,
  onSaved,
}: {
  row: CreatorRow;
  isNew: boolean;
  onClose: () => void;
  onSaved: (
    saved: { slug: string; is_visible: boolean },
    opts?: { another?: boolean },
  ) => void;
}) {
  const [f, setF, clearDraft] = useSessionDraft(
    `admin-draft:${row.site_id}:${row.id || "new"}:${row.updated_at || ""}`,
    row,
  );
  // Baseline for the dirty check — reset alongside f by "Create & add
  // another", where the original `row` prop would be stale.
  const [baseline, setBaseline] = useState(row);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>("basic");
  const [ofError, setOfError] = useState<string | null>(null);
  // Bumped by "Create & add another" to remount the tab content, resetting
  // any component-local state seeded from the previous row.
  const [formEpoch, setFormEpoch] = useState(0);
  const { confirm, dialog: confirmDialog } = useConfirm();

  // Unsaved edits vs. the baseline snapshot — closing while dirty must
  // never silently discard work.
  const dirty = useMemo(
    () => JSON.stringify(f) !== JSON.stringify(baseline),
    [f, baseline],
  );

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const requestClose = useCallback(async () => {
    if (
      !dirty ||
      (await confirm({
        title: "Discard unsaved changes?",
        description: "Any unsaved changes will be lost.",
        confirmLabel: "Discard",
        destructive: true,
      }))
    ) {
      clearDraft();
      onClose();
    }
  }, [dirty, confirm, onClose, clearDraft]);

  const set = useCallback(
    <K extends keyof CreatorRow>(k: K, v: CreatorRow[K]) =>
      setF((p) => {
        const next = { ...p, [k]: v };
        return k === "fact_evidence"
          ? next
          : {
              ...next,
              fact_evidence: invalidateCreatorEvidence(
                p,
                next,
              ) as CreatorRow["fact_evidence"],
            };
      }),
    [setF],
  );

  const previewSlug = useMemo(
    () => f.slug || slugify(f.name || ""),
    [f.slug, f.name],
  );
  // Required-field gate. The rules live in lib/admin/creator-required.ts —
  // two tiers (core identity always, full completeness on create only) and two
  // deliberate omissions (subscribers, price_full), all documented and tested
  // there rather than inline in a render.
  const missingRequired = useMemo(
    () => missingRequiredFields(f, isNew),
    [f, isNew],
  );
  const requiredOk = missingRequired.length === 0;

  // Inline duplicate-slug check (debounced) — catches the unique-constraint
  // failure while the operator is still typing, not at save time.
  const [slugToCheck, setSlugToCheck] = useState(previewSlug);
  useEffect(() => {
    const t = setTimeout(() => setSlugToCheck(previewSlug), 350);
    return () => clearTimeout(t);
  }, [previewSlug]);
  const conflictQ = useSlugConflict(
    f.site_id || null,
    slugToCheck,
    isNew ? null : f.id,
  );
  const slugTaken = conflictQ.data === true;

  const save = useCallback(
    async (e?: React.FormEvent, opts?: { another?: boolean }) => {
      if (e) e.preventDefault();
      if (saving) return;
      if (!requiredOk) {
        setTab(missingRequired[0].tab);
        setErr(
          `Fill in the required fields: ${missingRequired
            .map((x) => x.label)
            .join(", ")}`,
        );
        return;
      }
      const conflicts = profileCopyConflicts(
        [f.description, f.bio, f.bio_long].join("\n"),
        f.languages,
      );
      if (f.is_visible && conflicts.length) {
        setTab("seo");
        setErr(
          `The biography lists ${conflicts.join(", ")}, but those languages are not selected. Verify the facts before publishing.`,
        );
        return;
      }
      if (
        f.is_visible &&
        !baseline.is_visible &&
        !(await confirm({
          title: "Publish reviewed profile?",
          description:
            "Confirm the creator’s age, language list, prices, trial terms, location and biography agree with the source. The bio should use a consistent editorial voice.",
          confirmLabel: "Publish profile",
        }))
      )
        return;
      setErr(null);
      setSaving(true);
      const { url: normalizedOf, error: ofErr } = normalizeOnlyFansUrl(
        f.profile_url,
      );
      if (ofErr) {
        setOfError(ofErr);
        setTab("basic");
        setSaving(false);
        return;
      }
      const payload = {
        ...f,
        profile_url: normalizedOf,
        instagram: normalizeInstagram(f.instagram),
        tiktok: normalizeTiktok(f.tiktok),
        telegram: normalizeTelegram(f.telegram),
        // Strip a typed "@" on save: the column stores the bare username, and
        // an operator pasting "@ana" must not reintroduce the drift the
        // handle-normalization migration just cleaned up.
        handle: f.handle.replace(/^@+/, "").trim(),
        slug: f.slug || slugify(f.name),
        city_slug: f.city_slug || slugify(f.city),
      };
      // site_id is written on insert only — a profile never moves between
      // sites (slug uniqueness is per-site).
      const { id, site_id, ...updatable } = payload;
      try {
        try {
          payload.fact_evidence = validateCreatorEvidence(
            payload.fact_evidence ?? {},
            payload,
          ) as CreatorRow["fact_evidence"];
        } catch (e) {
          setTab("evidence");
          throw e;
        }
        // Fresh conflict check at save time — the debounced banner can lag
        // behind the keystrokes in both directions. Fail-open: the DB unique
        // constraint is the hard backstop.
        const taken = await slugConflictExists(
          site_id,
          payload.slug,
          isNew ? null : id,
        ).catch(() => false);
        if (taken) {
          setTab("basic");
          setErr("That URL slug is already used on this site.");
          return;
        }
        if (isNew) {
          const { error } = await supabase
            .from("creators")
            .insert({ ...updatable, site_id } as never);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("creators")
            .update(updatable as never)
            .eq("id", id);
          if (error) throw error;
        }
        clearDraft();
        if (isNew && opts?.another) {
          // Batch entry: keep the drawer open on a fresh row for the same
          // site instead of the close-reopen round-trip per creator.
          onSaved(
            { slug: payload.slug, is_visible: payload.is_visible },
            { another: true },
          );
          toast.success(`${payload.name} created`);
          const fresh = {
            ...emptyCreatorForSite(site_id || null),
            id: "",
          } as CreatorRow;
          setF(fresh);
          setBaseline(fresh);
          setTab("basic");
          setOfError(null);
          // Remount the tab content so components with row-seeded local
          // state (PriceGroup's discount %) reset with the fresh row.
          setFormEpoch((n) => n + 1);
        } else {
          onSaved({ slug: payload.slug, is_visible: payload.is_visible });
        }
      } catch (e: unknown) {
        // Every 23505 used to be reported as a slug collision, including the
        // three network-wide indexes — see humanizePgError.
        const { message, field } = humanizePgError(e);
        setErr(message);
        if (field === "slug" || field === "city") setTab("details");
        else if (field === "handle" || field === "profile_url") setTab("basic");
      } finally {
        setSaving(false);
      }
    },
    [
      f,
      isNew,
      onSaved,
      requiredOk,
      missingRequired,
      saving,
      baseline.is_visible,
      clearDraft,
      confirm,
      setF,
    ],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // A dialog stacked ABOVE the drawer (image cropper, confirm) owns the
      // keyboard — Escape must close it, not the drawer, and ⌘↵ must not save
      // a form the user may be mid-discarding. `:not([data-creator-drawer])`
      // excludes the drawer itself, which now carries role="dialog" too; the
      // old query only worked because the drawer lacked the role entirely,
      // which is exactly the a11y bug being fixed here.
      if (
        document.querySelector(
          '[role="dialog"]:not([data-creator-drawer]), [role="alertdialog"]',
        )
      )
        return;
      if (e.key === "Escape") requestClose();
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") save();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, requestClose]);

  /**
   * Focus management. The drawer had none: opening it left focus on the row's
   * Edit button behind the overlay, Tab walked through the search box, filter
   * chips and table rows sitting behind it, and closing it dropped focus to
   * the document. The managed wizard at least claimed `aria-modal`; this one
   * claimed nothing at all.
   */
  const headingId = useId();
  const drawerRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    focusables()[0]?.focus();

    function onTab(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      // A stacked dialog owns the trap while it is open.
      if (document.querySelector('[role="alertdialog"]')) return;
      if (document.querySelector('[role="dialog"]:not([data-creator-drawer])'))
        return;
      const els = focusables();
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      const active = document.activeElement;
      if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (active && !drawerRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onTab);
    return () => {
      window.removeEventListener("keydown", onTab);
      returnTo?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-[var(--dur-base)]"
      onClick={requestClose}
    >
      <form
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        data-creator-drawer
        onSubmit={save}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-border bg-background shadow-[var(--shadow-3)] animate-in slide-in-from-right duration-[var(--dur-slow)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div className="min-w-0">
            <h2
              id={headingId}
              className="truncate text-base font-semibold tracking-tight text-foreground"
            >
              {isNew ? "New creator" : "Edit creator"}
            </h2>
            <p className="caption mt-0.5 truncate">{TAB_SUBTITLES[tab]}</p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            className="btn btn-ghost btn-icon -mr-2"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs. The count badge is why save() jumping to the FIRST offending
            tab used to mean four save-fix-save round trips: nothing on the
            strip said Details still had problems while you were on Basics. */}
        <div
          role="tablist"
          className="flex gap-6 overflow-x-auto border-b border-border px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((t) => {
            const active = tab === t.k;
            // Not gated on isNew. Core identity is required on edit too, and
            // hiding the count there meant an edit could be blocked by a field
            // on a tab the operator had no reason to open.
            const missing = missingRequired.filter((m) => m.tab === t.k).length;
            return (
              <button
                key={t.k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.k)}
                className={`-mb-px flex shrink-0 items-center gap-1.5 border-b-2 py-3 text-sm transition-colors ${
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.l}
                {missing > 0 && (
                  <span
                    className="rounded-full bg-muted px-1.5 text-[10px] font-medium text-muted-foreground"
                    aria-label={`${missing} required fields remaining`}
                  >
                    {missing}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div key={formEpoch} className="flex-1 overflow-y-auto px-6 py-6">
          {tab === "basic" && (
            <BasicTab
              f={f}
              set={set}
              isNew={isNew}
              ofError={ofError}
              setOfError={setOfError}
              previewSlug={previewSlug}
              slugTaken={slugTaken}
            />
          )}
          {tab === "media" && <MediaTab f={f} set={set} />}
          {tab === "details" && (
            <DetailsTab f={f} set={set} setF={setF} previewSlug={previewSlug} />
          )}
          {tab === "seo" && <SeoTab f={f} set={set} />}
          {tab === "evidence" && (
            <EvidenceTab
              f={f}
              set={set}
              canRecord={
                !isNew &&
                JSON.stringify({ ...f, fact_evidence: null }) ===
                  JSON.stringify({ ...baseline, fact_evidence: null })
              }
            />
          )}
        </div>

        {err && (
          <div
            role="alert"
            className="mx-6 mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive"
          >
            {err}
          </div>
        )}

        {/* What is actually missing, and where.
            `missingRequired` was computed and never rendered — its only
            consumers were two `disabled` props. So a new creator faced eleven
            required fields across four tabs, a greyed-out Create, and no
            indication of what was wrong; the sole escape was ⌘↵, which
            bypasses the disabled button and finally populates the banner. */}
        {missingRequired.length > 0 && (
          <div className="mx-6 mt-3 rounded-lg bg-muted/60 px-3 py-2 text-xs">
            <span className="text-muted-foreground">
              {missingRequired.length} still to fill:{" "}
            </span>
            {missingRequired.map((m, i) => (
              <span key={m.label}>
                {i > 0 && <span className="text-muted-foreground">, </span>}
                <button
                  type="button"
                  onClick={() => setTab(m.tab)}
                  className="font-medium text-foreground underline underline-offset-2 hover:text-primary"
                >
                  {m.label}
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-border px-6 py-3">
          <span className="caption hidden sm:inline">
            <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px]">
              ⌘↵
            </kbd>{" "}
            to save
          </span>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={requestClose}
              className="btn btn-ghost btn-sm"
            >
              Cancel
            </button>
            {/* Not `disabled` any more. save() already jumps to the offending
                tab and lists the fields, and a disabled button cannot run it —
                so the greyed-out state was a dead end that explained nothing.
                `aria-disabled` keeps the affordance without blocking the
                click, and the checklist above says what is left. */}
            {isNew && (
              <button
                type="button"
                onClick={() => save(undefined, { another: true })}
                disabled={saving}
                aria-disabled={!requiredOk}
                className={`btn btn-secondary btn-sm ${requiredOk ? "" : "opacity-60"}`}
              >
                Create &amp; add another
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              aria-disabled={!requiredOk}
              className={`btn btn-primary btn-sm ${requiredOk ? "" : "opacity-60"}`}
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isNew ? "Create" : "Save changes"}
            </button>
          </div>
        </div>
      </form>
      {confirmDialog}
    </div>
  );
}
