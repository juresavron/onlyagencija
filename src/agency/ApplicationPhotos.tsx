import { useEffect, useRef, useState } from "react";
import { AlertCircle, ImagePlus, X } from "lucide-react";
import {
  APPLICATION_PHOTO_TYPES,
  MAX_APPLICATION_PHOTOS,
  applicationPhotoSize,
  validateApplicationPhotos,
} from "./application-photos";
import "./application-photos.css";

type Props = {
  files: File[];
  onChange(files: File[]): void;
  disabled?: boolean;
  error?: string;
};

function PhotoPreview({
  file,
  index,
  disabled,
  onRemove,
}: {
  file: File;
  index: number;
  disabled: boolean;
  onRemove(): void;
}) {
  const [url, setUrl] = useState<string>();
  const [previewFailed, setPreviewFailed] = useState(false);
  const inspectionRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    setPreviewFailed(false);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <li className="application-photo-preview card-base">
      <button
        type="button"
        className="application-photo-preview__image"
        data-photo-inspect
        disabled={disabled || previewFailed || !url}
        aria-label={`Inspect ${file.name}, photo ${index + 1}`}
        onClick={() => inspectionRef.current?.showModal()}
      >
        {url && !previewFailed ? (
          <img
            src={url}
            alt={`Selected portfolio photo ${index + 1}`}
            decoding="async"
            onError={() => setPreviewFailed(true)}
          />
        ) : (
          <span className="caption">
            {previewFailed ? "Preview unavailable" : "Preparing preview…"}
          </span>
        )}
      </button>
      <div className="application-photo-preview__details">
        <p className="application-photo-preview__name" title={file.name}>
          {file.name}
        </p>
        <p className="caption">{applicationPhotoSize(file.size)}</p>
        <button
          className="btn btn-secondary btn-sm application-photo-remove"
          type="button"
          disabled={disabled}
          onClick={onRemove}
          aria-label={`Remove ${file.name}, photo ${index + 1}`}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" /> Remove
        </button>
      </div>
      <dialog
        ref={inspectionRef}
        className="application-photo-inspection"
        aria-labelledby={`application-photo-inspection-title-${index}`}
        onClick={(event) => {
          if (event.target === event.currentTarget)
            inspectionRef.current?.close();
        }}
      >
        <div className="application-photo-inspection__content">
          <div className="application-photo-inspection__heading">
            <h3
              className="text-sm font-semibold"
              id={`application-photo-inspection-title-${index}`}
            >
              {file.name}
            </h3>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => inspectionRef.current?.close()}
            >
              <X className="h-4 w-4" aria-hidden="true" /> Close preview
            </button>
          </div>
          {url && (
            <img src={url} alt={`Full selected portfolio photo ${index + 1}`} />
          )}
          <p className="caption">
            This photo is only sent when you submit your application.
          </p>
        </div>
      </dialog>
    </li>
  );
}

/** Used on both editing and review so the final private files can be inspected. */
export function ApplicationPhotoPreviews({
  files,
  disabled = false,
  onRemove,
}: {
  files: File[];
  disabled?: boolean;
  onRemove(index: number): void;
}) {
  if (!files.length) return null;
  return (
    <ul className="application-photo-previews" aria-label="Selected photos">
      {files.map((file, index) => (
        <PhotoPreview
          key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
          file={file}
          index={index}
          disabled={disabled}
          onRemove={() => {
            onRemove(index);
            requestAnimationFrame(() => {
              const previews = document.querySelectorAll<HTMLButtonElement>(
                "[data-photo-inspect]",
              );
              const target =
                previews[Math.min(index, previews.length - 1)] ??
                document.getElementById("application-photos") ??
                document.getElementById("application-step-title");
              target?.focus({ preventScroll: true });
            });
          }}
        />
      ))}
    </ul>
  );
}

/** Controlled in-memory files; no photos or object URLs enter browser storage. */
export default function ApplicationPhotos({
  files,
  onChange,
  disabled = false,
  error,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectionError, setSelectionError] = useState("");
  const feedback = selectionError || error;
  const descriptionIds = [
    "application-photos-help",
    "application-photos-limits",
    "application-photos-memory",
    feedback && "application-photos-error",
  ]
    .filter(Boolean)
    .join(" ");

  function choosePhotos(incoming: File[]) {
    if (disabled || incoming.length === 0) return;
    const next = [...files, ...incoming];
    const issue = validateApplicationPhotos(next);
    if (issue) {
      setSelectionError(`${issue} No new photos were added.`);
      return;
    }
    setSelectionError("");
    onChange(next);
  }

  function removePhoto(index: number) {
    if (disabled) return;
    setSelectionError("");
    onChange(files.filter((_, position) => position !== index));
  }

  return (
    <div className="field application-photos">
      <label
        className="field-label"
        id="application-photos-label"
        htmlFor="application-photos"
      >
        Portfolio photos <span className="caption">(optional)</span>
      </label>
      <p className="field-help" id="application-photos-help">
        Share work samples if you would like to. Photos are for internal review
        and are not published in the directory.
      </p>
      <p className="caption mt-2" id="application-photos-limits">
        Up to 3 JPG, PNG, or WebP photos, 5 MiB each. Do not include identity
        documents or sensitive images.
      </p>

      <div className="application-photos__controls">
        <span
          className="btn btn-secondary application-photo-picker"
          data-disabled={disabled || undefined}
        >
          <ImagePlus className="h-4 w-4 text-primary" aria-hidden="true" />
          <span id="application-photos-action">
            {files.length ? "Add photos" : "Choose photos"}
          </span>
          <input
            ref={inputRef}
            id="application-photos"
            name="photos"
            type="file"
            multiple
            accept={APPLICATION_PHOTO_TYPES.join(",")}
            disabled={disabled}
            aria-labelledby="application-photos-label application-photos-action"
            aria-describedby={descriptionIds}
            aria-invalid={!!feedback}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                // Enter must open the picker rather than submit this form step.
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
            onChange={(event) => {
              choosePhotos(Array.from(event.currentTarget.files ?? []));
              // Selecting a removed file again must still trigger change.
              event.currentTarget.value = "";
            }}
          />
        </span>
        <p
          className="caption application-photos__count"
          role="status"
          aria-live="polite"
        >
          {files.length} of {MAX_APPLICATION_PHOTOS} photos selected
        </p>
      </div>

      {feedback && (
        <p className="field-error" id="application-photos-error" role="alert">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> {feedback}
        </p>
      )}

      <ApplicationPhotoPreviews
        files={files}
        disabled={disabled}
        onRemove={removePhoto}
      />
      <p className="caption mt-3" id="application-photos-memory">
        Photo files are not saved in your draft. If you leave or reload, choose
        them again or continue without photos.
      </p>
    </div>
  );
}
