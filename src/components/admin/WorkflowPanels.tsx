import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { workflowRpc, workflowCreators } from "@/lib/admin/workflows";

export type MessageWorkflow = {
  id: string;
  kind?: string;
  creator_id?: string | null;
  submission?: unknown;
  workflow_status?: string;
  internal_notes?: string;
  assigned_to?: string | null;
  follow_up_at?: string | null;
};
export function MessageWorkflowPanel({
  message,
  onSaved,
}: {
  message: MessageWorkflow;
  onSaved: () => void;
}) {
  const navigate = useNavigate();
  const [status, setStatus] = useState(message.workflow_status ?? "new");
  const [notes, setNotes] = useState(message.internal_notes ?? "");
  const [followup, setFollowup] = useState(
    message.follow_up_at?.slice(0, 16) ?? "",
  );
  const [handle, setHandle] = useState(
    (message.submission as { handle?: string } | null)?.handle ?? "",
  );
  const [busy, setBusy] = useState(false);
  const [assign, setAssign] = useState(false);
  async function save() {
    setBusy(true);
    try {
      const user = assign ? (await supabase.auth.getUser()).data.user : null;
      const { error } = await supabase
        .from("contact_messages")
        .update({
          workflow_status: status,
          internal_notes: notes,
          follow_up_at: followup
            ? new Date(followup + "Z").toISOString()
            : null,
          ...(user ? { assigned_to: user.id } : {}),
        })
        .eq("id", message.id);
      if (error) throw error;
      toast.success("Follow-up saved");
      onSaved();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save follow-up",
      );
    } finally {
      setBusy(false);
    }
  }
  async function convert() {
    setBusy(true);
    try {
      const id = await workflowRpc<string>("admin_convert_submission", {
        _message_id: message.id,
        _handle: handle,
      });
      onSaved();
      await navigate({ to: "/admin", search: { edit: id } });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create draft",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="space-y-3 border-t border-border px-6 py-4">
      <h3 className="font-semibold">Follow-up</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Status
          <select
            className="input mt-1"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {["new", "in_progress", "replied", "archived"].map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ")}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Follow up (UTC)
          <input
            className="input mt-1"
            type="datetime-local"
            value={followup}
            onChange={(e) => setFollowup(e.target.value)}
          />
        </label>
      </div>
      <label className="block text-sm">
        Internal notes
        <textarea
          className="input mt-1"
          maxLength={4000}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <label className="flex gap-2 text-sm">
        <input
          type="checkbox"
          checked={assign}
          onChange={(e) => setAssign(e.target.checked)}
        />
        Assign to me{message.assigned_to ? " (currently assigned)" : ""}
      </label>
      <p className="caption">
        Opening an email app does not send a reply. Mark replied after sending.
      </p>
      <button
        disabled={busy}
        className="btn btn-secondary btn-sm"
        onClick={save}
      >
        Save follow-up
      </button>
      {message.creator_id ? (
        <Link
          className="btn btn-secondary btn-sm ml-2"
          to="/admin"
          search={{ edit: message.creator_id }}
        >
          Open linked creator
        </Link>
      ) : (
        <details className="text-sm">
          <summary className="cursor-pointer">
            Create a creator draft from this request
          </summary>
          <p className="caption my-2">
            Creates a hidden draft. Confirm the name, age, language, price,
            location and copy before publishing.
          </p>
          <label>
            Profile handle
            <input
              className="input mt-1"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
          </label>
          <button
            className="btn btn-secondary btn-sm mt-2"
            disabled={busy || handle.trim().length < 2}
            onClick={convert}
          >
            Create hidden draft
          </button>
        </details>
      )}
    </section>
  );
}

export type RemovalWorkflow = {
  id: string;
  site_id: string;
  handled: boolean;
  creator_id?: string | null;
  outcome?: string | null;
  resolution_note?: string | null;
  resolved_at?: string | null;
};
export function RemovalWorkflowPanel({
  request,
  onSaved,
}: {
  request: RemovalWorkflow;
  onSaved: () => void;
}) {
  const q = useQuery({
    queryKey: ["workflow-creators", request.site_id],
    queryFn: () => workflowCreators(request.site_id),
  });
  const [creator, setCreator] = useState(request.creator_id ?? "");
  const [outcome, setOutcome] = useState("hidden");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function resolve() {
    if (
      outcome === "hidden" &&
      !window.confirm(
        "Hide the selected creator from the public website and resolve this request?",
      )
    )
      return;
    setBusy(true);
    try {
      await workflowRpc("admin_resolve_removal", {
        _request_id: request.id,
        _creator_id: creator || null,
        _outcome: outcome,
        _note: note,
      });
      toast.success("Resolution recorded");
      onSaved();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not resolve request",
      );
    } finally {
      setBusy(false);
    }
  }
  if (request.handled)
    return (
      <div className="border-t px-6 py-4 text-sm">
        <strong>{request.outcome ?? "Handled before workflow tracking"}</strong>
        <p>{request.resolution_note}</p>
        {request.resolved_at && (
          <p className="caption">
            {new Date(request.resolved_at).toLocaleString()}
          </p>
        )}
      </div>
    );
  return (
    <section className="space-y-3 border-t border-border px-6 py-4">
      <h3 className="font-semibold">Resolve request</h3>
      {q.isError ? (
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => q.refetch()}
        >
          Retry creator lookup
        </button>
      ) : (
        <label className="block text-sm">
          Affected creator
          <select
            className="input mt-1"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
          >
            <option value="">Choose creator</option>
            {q.data?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.is_visible ? "" : " (hidden)"}
              </option>
            ))}
          </select>
        </label>
      )}
      {creator && (
        <Link
          className="text-sm underline"
          to="/admin"
          search={{ edit: creator }}
        >
          Review or correct profile
        </Link>
      )}
      <label className="block text-sm">
        Outcome
        <select
          className="input mt-1"
          value={outcome}
          onChange={(e) => setOutcome(e.target.value)}
        >
          <option value="hidden">Hide profile</option>
          <option value="corrected">Correction completed</option>
          <option value="rejected">Reject request</option>
        </select>
      </label>
      <label className="block text-sm">
        Resolution note
        <textarea
          className="input mt-1"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={4000}
        />
      </label>
      <p className="caption">
        “Hide profile” removes the listing. “Correction completed” records a
        correction you have already saved.
      </p>
      <button
        className="btn btn-primary btn-sm"
        disabled={
          busy || note.trim().length < 5 || (outcome !== "rejected" && !creator)
        }
        onClick={resolve}
      >
        Confirm resolution
      </button>
    </section>
  );
}

export function PromotionFulfilment({
  orderId,
  onSaved,
}: {
  orderId: string;
  onSaved: () => void;
}) {
  const q = useQuery({
    queryKey: ["workflow-creators", "all"],
    queryFn: () => workflowCreators(),
  });
  const [creator, setCreator] = useState("");
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [start, setStart] = useState(new Date().toISOString().slice(0, 16));
  const [end, setEnd] = useState(
    new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 16),
  );
  const [busy, setBusy] = useState(false);
  async function finish() {
    setBusy(true);
    try {
      await workflowRpc("admin_complete_promotion", {
        _order_id: orderId,
        _creator_id: creator,
        _url: url,
        _start: new Date(start + "Z").toISOString(),
        _end: new Date(end + "Z").toISOString(),
        _notes: notes,
      });
      toast.success("Delivery recorded");
      onSaved();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not record delivery",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <details className="border-t border-border p-4">
      <summary className="cursor-pointer font-semibold">
        Record live placement
      </summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Published creator
          <select
            className="input mt-1"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
          >
            <option value="">Choose creator</option>
            {q.data
              ?.filter((c) => c.is_visible)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.site_id}
                </option>
              ))}
          </select>
        </label>
        {q.isError && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => q.refetch()}
          >
            Retry creators
          </button>
        )}
        <label className="text-sm">
          Public placement URL
          <input
            className="input mt-1"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </label>
        <label className="text-sm">
          Starts (UTC)
          <input
            className="input mt-1"
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
        <label className="text-sm">
          Ends (UTC)
          <input
            className="input mt-1"
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </label>
        <label className="text-sm sm:col-span-2">
          Delivered package and websites
          <textarea
            className="input mt-1"
            maxLength={4000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
        <p className="caption sm:col-span-2">
          Verify each purchased placement before confirming. This records
          delivery; it does not publish or schedule placements for you.
        </p>
        <button
          className="btn btn-primary btn-sm"
          disabled={
            busy ||
            !creator ||
            !url.startsWith("https://") ||
            notes.trim().length < 10 ||
            !start ||
            !end
          }
          onClick={finish}
        >
          Confirm placement is live
        </button>
      </div>
    </details>
  );
}
