import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Inbox, CheckCircle2, Ban, CalendarClock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { StatCard } from "@/components/admin/StatCard";
import { Panel, PanelHeader } from "@/components/admin/import/Panel";
import { SourcesPanel } from "@/components/admin/import/SourcesPanel";
import { IngestPanel } from "@/components/admin/import/IngestPanel";
import {
  QueueToolbar,
  type QueueFilter,
} from "@/components/admin/import/QueueToolbar";
import {
  CandidateRow,
  type Draft,
} from "@/components/admin/import/CandidateRow";
import { citiesForTenant } from "@/tenants/cities";
import { emptyCreator, slugify } from "@/lib/admin/creators";
import { generateCreatorCopy } from "@/lib/admin/copy-ai";
import {
  blockFor,
  runCostUsd,
  useCandidates,
  useImportSources,
  useRejectCandidates,
  type Candidate,
  type ImportSource,
} from "@/lib/admin/import";
import { TENANTS } from "@/tenants";

export const Route = createFileRoute("/admin/import")({
  component: ImportPage,
});

/**
 * Review queue for scraped candidates (Apify OnlyFans Discovery Scraper).
 *
 * Every site states in its hero and llms.txt that profiles are "reviewed
 * manually before published". This page is where that claim is kept true: the
 * importer only ever writes to `import_candidates`, and a creator row exists
 * only once a human here has assigned a country, read the copy and approved it.
 *
 * The page is the shell — counts, panels, filtering. The rules live in
 * lib/admin/import-rules, the data layer in lib/admin/import, and each panel
 * owns its own markup.
 */

const emptyDraft = (siteId: string): Draft => ({
  siteId,
  citySlug: "",
  description: "",
  bio: "",
  bioLong: "",
  categories: [],
});

function ImportPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { isAdmin } = useAdminAuth();

  const q = useCandidates(isAdmin);
  const sourcesQ = useImportSources(isAdmin);
  const reject = useRejectCandidates();

  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [writingId, setWritingId] = useState<string | null>(null);
  const [ingesting, setIngesting] = useState(false);
  const [runningSource, setRunningSource] = useState<string | null>(null);

  const [filter, setFilter] = useState<QueueFilter>("ready");
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");

  const pending = useMemo(() => q.data ?? [], [q.data]);

  const { ready, blocked } = useMemo(() => {
    const ready: Candidate[] = [];
    const blocked: Candidate[] = [];
    for (const c of pending) (blockFor(c) ? blocked : ready).push(c);
    return { ready, blocked };
  }, [pending]);

  const shown = useMemo(() => {
    const base =
      filter === "ready" ? ready : filter === "blocked" ? blocked : pending;
    const needle = query.trim().toLowerCase();
    return base.filter((c) => {
      if (country === "none" && c.target_site_id) return false;
      if (country && country !== "none" && c.target_site_id !== country)
        return false;
      if (!needle) return true;
      return (
        (c.name ?? "").toLowerCase().includes(needle) ||
        (c.handle ?? "").toLowerCase().includes(needle)
      );
    });
  }, [filter, ready, blocked, pending, query, country]);

  /** The source's country pre-fills the picker; the reviewer can override. */
  const draftFor = (id: string): Draft => {
    const existing = drafts[id];
    if (existing) return existing;
    const c = pending.find((x) => x.id === id);
    return emptyDraft(c?.target_site_id ?? "");
  };
  const setDraft = (id: string, patch: Partial<Draft>) =>
    setDrafts((d) => ({ ...d, [id]: { ...draftFor(id), ...patch } }));

  /** Pull a finished Apify dataset into the queue. Free — no actor run. */
  async function ingest(datasetId: string, siteId: string) {
    if (ingesting) return;
    setIngesting(true);
    const { data, error } = await supabase.functions.invoke("import-apify", {
      body: { datasetId, siteId: siteId || undefined },
    });
    setIngesting(false);
    const r = data as {
      ok?: boolean;
      error?: string;
      hint?: string;
      fetched?: number;
      inserted?: number;
      belowFloor?: number;
      skippedExisting?: number;
    } | null;
    if (error && !r) return toast.error(`Import failed: ${error.message}`);
    if (!r?.ok) return toast.error(r?.hint ?? r?.error ?? "Import failed");
    toast.success(summariseRun(r));
    qc.invalidateQueries({ queryKey: ["import-candidates"] });
  }

  /** Run one saved country source now, outside its schedule. Costs money. */
  async function runSource(src: ImportSource) {
    if (runningSource) return;
    if (
      !window.confirm(
        `Run "${src.label}" now? Up to ${src.max_results} profiles — roughly $${runCostUsd(src.max_results).toFixed(2)} on your Apify account.`,
      )
    )
      return;
    setRunningSource(src.id);
    const { data, error } = await supabase.functions.invoke("import-apify", {
      body: { sourceId: src.id },
    });
    setRunningSource(null);
    const r = data as {
      ok?: boolean;
      error?: string;
      hint?: string;
      fetched?: number;
      inserted?: number;
      belowFloor?: number;
      skippedExisting?: number;
    } | null;
    if (error && !r) return toast.error(error.message || "Run failed");
    if (!r?.ok) return toast.error(r?.hint ?? r?.error ?? "Run failed");
    toast.success(`${src.label}: ${summariseRun(r)}`);
    qc.invalidateQueries({ queryKey: ["import-candidates"] });
    qc.invalidateQueries({ queryKey: ["import-sources"] });
  }

  /**
   * Write the profile's copy in the target country's language and house style.
   *
   * Country first, deliberately: the language, the category labels and the
   * whole register come from the site the profile is going to, so there is
   * nothing sensible to generate before that is picked.
   */
  async function writeCopy(c: Candidate): Promise<boolean> {
    const d = draftFor(c.id);
    if (!d.siteId) {
      toast.error("Pick a country first");
      return false;
    }
    if (writingId) return false;
    setWritingId(c.id);
    try {
      const copy = await generateCreatorCopy(d.siteId, {
        name: c.name?.trim() || c.handle?.trim() || "",
        city:
          d.citySlug && d.citySlug !== "-"
            ? (citiesForTenant(d.siteId).find((x) => x.slug === d.citySlug)
                ?.name ?? null)
            : null,
        subscribers: c.subscribers_raw,
        likes: c.likes_raw,
        price: c.price,
        instagram: c.instagram,
        tiktok: c.tiktok,
        signals: c.bio,
      });
      setDraft(c.id, {
        description: copy.description,
        bio: copy.bio,
        bioLong: copy.bio_long,
        categories: copy.categories,
      });
      return true;
    } catch (e) {
      toast.error((e as Error).message);
      return false;
    } finally {
      setWritingId(null);
    }
  }

  /**
   * Approve → one hidden `creators` row. Hidden, always: publishing is a
   * separate deliberate act on the creators page, exactly as it is for a
   * manually added profile.
   *
   * The first click on a candidate with no copy yet WRITES the copy and stops
   * there, so approving is always two clicks: confirm the creator, read what
   * came back, approve it. Generating straight into a saved row would mean a
   * profile existed that no human had read, and every site's hero and llms.txt
   * promise the opposite.
   */
  async function approve(c: Candidate) {
    const d = draftFor(c.id);
    if (!d.siteId) return toast.error("Pick a country first");
    if (!d.description.trim()) {
      const wrote = await writeCopy(c);
      if (wrote)
        toast.success(
          "Copy written — read it, then approve to save the profile",
        );
      return;
    }
    if (!c.profile_url) return toast.error("Candidate has no OnlyFans URL");

    setBusyId(c.id);
    const city =
      d.citySlug && d.citySlug !== "-"
        ? citiesForTenant(d.siteId).find((x) => x.slug === d.citySlug)
        : null;
    const name = c.name?.trim() || c.handle?.trim() || "";
    const row = {
      ...emptyCreator,
      site_id: d.siteId,
      slug: slugify(name),
      name,
      handle: (c.handle ?? "").replace(/^@+/, ""),
      profile_url: c.profile_url,
      image: c.avatar_url ?? "",
      // Written copy when there is any, the description otherwise. The scraped
      // bio is NOT a fallback: it is the creator's own promotional text, in
      // whatever language and register they wrote it, and publishing it as the
      // site's own words was both off-style and someone else's copy.
      bio: d.bio.trim() || d.description.trim(),
      bio_long: d.bioLong.trim() || d.description.trim(),
      description: d.description.trim(),
      categories: d.categories,
      city: city ? city.name : "-",
      city_slug: city ? city.slug : "",
      subscribers: c.subscribers_raw ?? "",
      likes: c.likes_raw ?? "",
      price: c.price ?? 0,
      instagram: c.instagram ?? "",
      tiktok: c.tiktok ?? "",
      languages: [TENANTS[d.siteId]?.defaultCreatorLanguage ?? "EN"],
      // Scraped, not confirmed. `verified` is a claim the site makes to
      // visitors, so it is set by a human on the creator page after checking —
      // never inherited from a scrape.
      verified: false,
      is_visible: false,
    };

    const { data: created, error } = await supabase
      .from("creators")
      .insert(row)
      .select("id")
      .single();
    if (error) {
      setBusyId(null);
      // The network-wide unique index is the backstop behind the collision
      // column; surface its message rather than a generic failure.
      return toast.error(error.message);
    }
    const { error: statusError } = await supabase
      .from("import_candidates")
      .update({
        status: "imported",
        target_site_id: d.siteId,
        created_creator_id: created.id,
      })
      .eq("id", c.id);
    setBusyId(null);
    setOpenId(null);
    if (statusError)
      toast.error(
        `Draft created, but queue status could not be updated: ${statusError.message}. Open the draft before retrying.`,
      );
    toast.success(`${name} saved as a hidden draft`, {
      duration: 15000,
      action: {
        label: "Open draft",
        onClick: () => navigate({ to: "/admin", search: { edit: created.id } }),
      },
    });
    qc.invalidateQueries({ queryKey: ["import-candidates"] });
    qc.invalidateQueries({ queryKey: ["admin-creators"] });
  }

  async function dismissBlocked() {
    const targets = shown.filter((c) => !!blockFor(c));
    if (!targets.length)
      return toast.info("No blocked candidates in the current view.");
    if (
      !window.confirm(
        `Dismiss ${targets.length} blocked candidates in the current view? They stay in the database as rejected, so raising or lowering a threshold can bring them back.`,
      )
    )
      return;
    const n = await reject.mutateAsync(targets.map((c) => c.id));
    toast.success(`${n} dismissed`);
  }

  const scheduled = (sourcesQ.data ?? []).filter(
    (s) => s.enabled && s.frequency !== "off",
  ).length;

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 overflow-x-hidden px-4 py-6 sm:py-8">
      <PageHeader
        title="Import queue"
        description="Scraped candidates awaiting review. Approving creates a hidden profile — publish it from Creators once you have checked it."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={Inbox}
          label="Pending"
          value={pending.length}
          tone="muted"
        />
        <StatCard
          icon={CheckCircle2}
          label="Ready to review"
          value={ready.length}
          tone="success"
        />
        <StatCard
          icon={Ban}
          label="Blocked"
          value={blocked.length}
          hint={blocked.length ? "duplicate or below floor" : undefined}
          tone="warning"
        />
        <StatCard
          icon={CalendarClock}
          label="Scheduled sources"
          value={scheduled}
          hint={`of ${sourcesQ.data?.length ?? 0}`}
        />
      </div>

      {(sourcesQ.data?.length ?? 0) > 0 && (
        <SourcesPanel
          sources={sourcesQ.data ?? []}
          runningId={runningSource}
          onRun={runSource}
        />
      )}

      <IngestPanel running={ingesting} onIngest={ingest} />

      <Panel>
        <PanelHeader
          title="Candidates"
          meta={`${shown.length} shown`}
          hint="A row is a decision: is this a real creator worth listing? Open it to write the copy and assign a country."
        />

        <div className="border-b border-border/60 px-4 py-3">
          <QueueToolbar
            query={query}
            onQuery={setQuery}
            country={country}
            onCountry={setCountry}
            filter={filter}
            onFilter={setFilter}
            counts={{
              ready: ready.length,
              blocked: blocked.length,
              all: pending.length,
            }}
            onDismissBlocked={dismissBlocked}
            dismissCount={shown.filter((c) => !!blockFor(c)).length}
            dismissing={reject.isPending}
          />
        </div>

        {q.isError ? (
          <QueryErrorCard onRetry={() => q.refetch()} />
        ) : q.isLoading ? (
          <p className="caption px-4 py-10 text-center">Loading…</p>
        ) : shown.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-foreground">
              {pending.length === 0
                ? "Nothing waiting for review"
                : "Nothing matches this filter"}
            </p>
            <p className="caption mx-auto mt-1 max-w-md">
              {pending.length === 0
                ? "Run a country source above, or ingest a finished Apify dataset by ID."
                : "Clear the search, or switch to All to see every pending candidate."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border/60">
            {shown.map((c) => (
              <CandidateRow
                key={c.id}
                candidate={c}
                draft={draftFor(c.id)}
                open={openId === c.id}
                busy={busyId === c.id || reject.isPending}
                writing={writingId === c.id}
                onToggle={() => setOpenId(openId === c.id ? null : c.id)}
                onDraft={(patch) => setDraft(c.id, patch)}
                onApprove={() => approve(c)}
                onReject={async () => {
                  setBusyId(c.id);
                  await reject.mutateAsync([c.id]);
                  setBusyId(null);
                }}
              />
            ))}
          </ul>
        )}
      </Panel>
    </main>
  );
}

/**
 * One sentence for a finished run. A run that fetched profiles and staged none
 * has to say WHY — "all 100 were under the subscriber floor" is a threshold to
 * tune, a bare "0 new" reads as a broken scraper, and they need opposite
 * responses from the operator.
 */
function summariseRun(r: {
  fetched?: number;
  inserted?: number;
  belowFloor?: number;
  skippedExisting?: number;
}): string {
  const parts = [`${r.inserted ?? 0} new`];
  if (r.belowFloor) parts.push(`${r.belowFloor} below the floor`);
  if (r.skippedExisting) parts.push(`${r.skippedExisting} already seen`);
  return `Fetched ${r.fetched ?? 0} — ${parts.join(", ")}`;
}
