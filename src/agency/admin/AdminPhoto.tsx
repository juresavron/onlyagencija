import { useEffect, useRef, useState } from "react";
import { Expand, Loader2, RefreshCw, X } from "lucide-react";
import type { AdminApplicationPhoto } from "./contracts";
import { getAdminPhoto, isAborted } from "./client";
import { photoSize } from "./view";

export default function AdminPhoto({
  applicationId,
  photo,
  onAccessProblem,
}: {
  applicationId: string;
  photo: AdminApplicationPhoto;
  onAccessProblem(error: unknown): boolean;
}) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    let objectUrl = "";
    setUrl("");
    setError("");
    getAdminPhoto(applicationId, photo.id, controller.signal)
      .then((file) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(file);
        setUrl(objectUrl);
      })
      .catch((failure) => {
        if (
          isAborted(failure) ||
          controller.signal.aborted ||
          onAccessProblem(failure)
        )
          return;
        setError(
          failure instanceof Error
            ? failure.message
            : "Could not load this photo.",
        );
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [applicationId, photo.id, retry, onAccessProblem]);
  return (
    <li className="card-base agency-admin-photo">
      {error ? (
        <div className="agency-admin-photo-state">
          <p className="caption" role="alert">
            {error}
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setRetry((current) => current + 1)}
          >
            <RefreshCw size={15} aria-hidden />
            Retry photo
          </button>
        </div>
      ) : !url ? (
        <div className="agency-admin-photo-state" role="status">
          <Loader2 className="agency-admin-spin" size={20} aria-hidden />
          <p className="caption">Loading private photo…</p>
        </div>
      ) : (
        <button
          type="button"
          className="agency-admin-photo-preview"
          aria-label={`Open ${photo.originalName}`}
          onClick={() => dialog.current?.showModal()}
        >
          <img src={url} alt={photo.originalName} />
          <span>
            <Expand size={16} aria-hidden />
            Inspect photo
          </span>
        </button>
      )}
      <div className="agency-admin-photo-caption">
        <strong>{photo.originalName}</strong>
        <span className="caption">{photoSize(photo.size)}</span>
      </div>
      <dialog
        ref={dialog}
        className="agency-admin-photo-dialog"
        aria-labelledby={`admin-photo-${photo.id}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="agency-admin-photo-dialog-content">
          <div className="agency-admin-photo-dialog-heading">
            <h2 className="h3" id={`admin-photo-${photo.id}`}>
              {photo.originalName}
            </h2>
            <button
              type="button"
              className="btn btn-secondary agency-admin-photo-close"
              aria-label="Close photo preview"
              title="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X size={17} aria-hidden />
            </button>
          </div>
          {url && <img src={url} alt={photo.originalName} />}
          <p className="caption">
            Private application attachment · {photoSize(photo.size)}
          </p>
        </div>
      </dialog>
    </li>
  );
}
