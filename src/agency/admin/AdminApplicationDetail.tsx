import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Loader2,
  RefreshCw,
  Save,
  ShieldCheck,
} from "lucide-react";
import { Field } from "@/components/admin/form-primitives";
import {
  APPLICATION_STATUSES,
  type AdminApplicationDetail,
  type AdminApplicationStatus,
} from "./contracts";
import { AdminApiError, isAborted, updateAdminApplication } from "./client";
import { adminDate, STATUS_LABELS } from "./view";
import { applicationMarketLabel } from "../application-context";
import AdminPhoto from "./AdminPhoto";

export function StatusBadge({ status }: { status: AdminApplicationStatus }) {
  return (
    <span className={`agency-admin-status agency-admin-status-${status}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
function safeProfile(value: string | null) {
  try {
    const url = new URL(value ?? "");
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
export default function AdminApplicationDetailView({
  application,
  onAccessProblem,
  onSaved,
  onReload,
}: {
  application: AdminApplicationDetail;
  onAccessProblem(error: unknown): boolean;
  onSaved(application: AdminApplicationDetail): void;
  onReload(): void;
}) {
  const [status, setStatus] = useState(application.status);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [conflict, setConflict] = useState(false);
  const request = useRef<AbortController | null>(null);
  useEffect(() => {
    setStatus(application.status);
    setConflict(false);
    setError("");
  }, [application.id, application.status, application.revision]);
  useEffect(() => () => request.current?.abort(), [application.id]);
  async function save() {
    if (
      pending ||
      status === application.status ||
      !application.canUpdateStatus ||
      application.revision === null ||
      conflict
    )
      return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const updated = await updateAdminApplication(
        application.id,
        {
          status,
          expectedStatus: application.status,
          expectedRevision: application.revision,
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      onSaved(updated);
      setStatus(updated.status);
      setNotice(`Status saved: ${STATUS_LABELS[updated.status]}.`);
    } catch (failure) {
      if (
        isAborted(failure) ||
        controller.signal.aborted ||
        onAccessProblem(failure)
      )
        return;
      if (failure instanceof AdminApiError && failure.status === 409) {
        setConflict(true);
        setError(
          "This application changed since you opened it. Reload the latest details before choosing a status again. Your change was not saved.",
        );
      } else
        setError(
          "The status change could not be confirmed. Your selection is still here. Reload the application to check the latest saved status, or try saving again.",
        );
    } finally {
      if (!controller.signal.aborted) setPending(false);
      request.current = null;
    }
  }
  const profile = safeProfile(application.profileUrl);
  const writable = application.canUpdateStatus && application.revision !== null;
  return (
    <div className="agency-admin-detail-grid">
      <div className="agency-admin-detail-main">
        <section
          className="card-base agency-admin-section"
          aria-labelledby="admin-applicant-title"
        >
          <h2 className="h3" id="admin-applicant-title">
            Applicant details
          </h2>
          <dl className="agency-admin-values">
            <dt>Name</dt>
            <dd>{application.name}</dd>
            <dt>Email</dt>
            <dd>{application.email}</dd>
            <dt>Market</dt>
            <dd>{applicationMarketLabel(application.market)}</dd>
            <dt>Received</dt>
            <dd>{adminDate(application.createdAt)}</dd>
            <dt>Reference</dt>
            <dd className="agency-admin-reference">{application.reference}</dd>
            <dt>Profile</dt>
            <dd>
              {profile ? (
                <a
                  href={profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="agency-admin-profile"
                >
                  {application.profileUrl}
                  <ExternalLink size={14} aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                application.profileUrl || "Not provided"
              )}
            </dd>
          </dl>
        </section>
        <section
          className="card-base agency-admin-section"
          aria-labelledby="admin-photos-title"
        >
          <div className="agency-admin-section-heading">
            <h2 className="h3" id="admin-photos-title">
              Private photos
            </h2>
            <span className="caption">
              {application.photos.length} attachment
              {application.photos.length === 1 ? "" : "s"}
            </span>
          </div>
          {application.photos.length ? (
            <>
              <p className="caption">
                Select a photo to inspect the full image.
              </p>
              <ul className="agency-admin-photo-grid">
                {application.photos.map((photo) => (
                  <AdminPhoto
                    key={photo.id}
                    applicationId={application.id}
                    photo={photo}
                    onAccessProblem={onAccessProblem}
                  />
                ))}
              </ul>
            </>
          ) : (
            <p className="copy">No portfolio photos were attached.</p>
          )}
        </section>
        <section
          className="card-base agency-admin-section"
          aria-labelledby="admin-goals-title"
        >
          <h2 className="h3" id="admin-goals-title">
            Goals and support requested
          </h2>
          <p className="copy agency-admin-message">
            {application.message || "No optional note was provided."}
          </p>
        </section>
      </div>
      <aside
        className="agency-admin-review-column"
        aria-label="Application review"
      >
        <section
          className="card-base agency-admin-section"
          aria-labelledby="admin-status-title"
        >
          <div className="agency-admin-section-heading">
            <h2 className="h3" id="admin-status-title">
              Review status
            </h2>
            <StatusBadge status={application.status} />
          </div>
          <p className="caption">
            Internal tracking only. Status changes do not send an email or
            message.
          </p>
          {!writable && (
            <p className="agency-admin-notice">
              Status updates are not configured for this application store yet.
              You can still review the details and private photos.
            </p>
          )}
          <div className="agency-admin-status-form">
            <Field label="Status">
              <select
                className="select"
                value={status}
                disabled={pending || !writable || conflict}
                onChange={(event) => {
                  setStatus(event.target.value as AdminApplicationStatus);
                  setNotice("");
                }}
              >
                {APPLICATION_STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {STATUS_LABELS[value]}
                  </option>
                ))}
              </select>
            </Field>
            <button
              type="button"
              className="btn btn-primary"
              onClick={save}
              disabled={
                pending ||
                !application.canUpdateStatus ||
                application.revision === null ||
                status === application.status ||
                conflict
              }
            >
              {pending ? (
                <Loader2 className="agency-admin-spin" size={16} aria-hidden />
              ) : (
                <Save size={16} aria-hidden />
              )}
              {pending ? "Saving status…" : "Save status"}
            </button>
          </div>
          {error && (
            <div className="agency-admin-error" role="alert">
              <p>{error}</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onReload}
              >
                <RefreshCw size={15} aria-hidden />
                Reload latest
              </button>
            </div>
          )}
          {notice && (
            <p className="agency-admin-success" role="status">
              {notice}
            </p>
          )}
          {application.updatedAt && (
            <p className="caption">
              Last updated {adminDate(application.updatedAt)}
            </p>
          )}
        </section>
        <section
          className="card-base agency-admin-section"
          aria-labelledby="admin-consent-title"
        >
          <h2 className="h3" id="admin-consent-title">
            Application record
          </h2>
          <p className="agency-admin-consent">
            <ShieldCheck size={18} aria-hidden />
            {application.consent
              ? "Consent recorded with this application."
              : "No consent is recorded for this application."}
          </p>
          <p className="caption">
            Details and attachments are private. Reviewing an application does
            not publish a profile or confirm an agreement.
          </p>
        </section>
      </aside>
    </div>
  );
}
