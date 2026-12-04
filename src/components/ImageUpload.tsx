import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Crop, Loader2, Upload, X } from "lucide-react";
import { ImageCropper, type CropPreset } from "./ImageCropper";
import { COVER_IMAGE_CLASS } from "@/components/coverImage";
import { useT } from "@/hooks/useTenant";

type Props = {
  value: string;
  onChange: (url: string) => void;
  /** Storage path prefix inside bucket */
  folder: "profiles" | "covers";
  /** Crop preset — controls aspect, output dims, and live previews */
  preset: CropPreset;
  previewClass?: string;
  label?: string;
  /**
   * Target bucket. Defaults to the admin one; the public /advertise funnel
   * passes "order-uploads", which is the only bucket anon may write to.
   */
  bucket?: "creator-media" | "order-uploads";
  /**
   * Whether an admin session is required before uploading. True for
   * creator-media (admin-only INSERT policy), false on the public funnel —
   * where demanding a session would just produce an error no visitor can act
   * on. The storage policies are the real gate either way; this only decides
   * whether to fail early with a sentence that makes sense.
   */
  requireAuth?: boolean;
};

export function ImageUpload({
  value,
  onChange,
  folder,
  preset,
  previewClass = "h-40 w-40",
  label,
  bucket = "creator-media",
  requireAuth = true,
}: Props) {
  const t = useT();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);

  function openCropperForFile(file: File) {
    setErr(null);
    if (!file.type.startsWith("image/")) {
      setErr(t("shared.upload.notImage"));
      return;
    }
    const url = URL.createObjectURL(file);
    setCropSrc(url);
  }

  async function openCropperForExisting() {
    setErr(null);
    if (!value) return;
    try {
      const res = await fetch(value, { mode: "cors" });
      if (!res.ok) throw new Error(`Fetch ${res.status}`);
      const blob = await res.blob();
      setCropSrc(URL.createObjectURL(blob));
    } catch {
      setErr(t("shared.upload.reloadFailed"));
    }
  }

  async function uploadCropped(blob: Blob) {
    setBusy(true);
    setErr(null);
    try {
      if (requireAuth) {
        const { data: sess } = await supabase.auth.getSession();
        if (!sess.session) throw new Error(t("shared.upload.notSignedIn"));
      }
      const path = `${folder}/${crypto.randomUUID()}.webp`;
      const { error } = await supabase.storage.from(bucket).upload(path, blob, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: false,
      });
      if (error) {
        if (/row-level security|Unauthorized|403/i.test(error.message)) {
          throw new Error(t("shared.upload.noPermission"));
        }
        throw error;
      }
      const { data } = supabase.storage.from(bucket).getPublicUrl(path);
      onChange(data.publicUrl);
      if (cropSrc) URL.revokeObjectURL(cropSrc);
      setCropSrc(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : t("shared.upload.genericError"));
      // RETHROW. Swallowing this made `await onConfirm(blob)` resolve normally
      // inside ImageCropper.handleConfirm, so its catch never ran and its
      // `busy` was never cleared: the cropper sat open forever with a disabled,
      // spinning Save button, while the message set just above rendered
      // UNDERNEATH the cropper's own backdrop. The only way out was Cancel,
      // which discarded the crop and explained nothing — and since both images
      // are required to create a creator, that was a dead stop.
      throw e;
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      {label && <div className="field-label">{label}</div>}
      <div
        className="flex items-start gap-3"
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) openCropperForFile(f);
        }}
      >
        {value ? (
          <div
            className={`img-frame relative shrink-0 overflow-hidden rounded-xl border bg-muted ${err ? "border-destructive" : "border-border"} ${previewClass}`}
          >
            <img src={value} alt="" className={COVER_IMAGE_CLASS} />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-1 top-1 rounded-full bg-foreground/70 p-1.5 text-background transition-colors duration-[var(--dur-fast)] hover:bg-foreground"
              aria-label={t("shared.upload.removeImage")}
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div
            className={`flex shrink-0 items-center justify-center rounded-xl border border-dashed text-xs transition-colors ${dragOver ? "border-primary bg-primary/5 text-primary" : err ? "border-destructive text-destructive" : "border-border bg-muted/40 text-muted-foreground"} ${previewClass}`}
          >
            {dragOver
              ? t("shared.upload.dropFile")
              : t("shared.upload.dragOrUpload")}
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="btn btn-secondary btn-sm"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {busy
                ? t("shared.upload.uploading")
                : value
                  ? t("shared.upload.replaceImage")
                  : t("shared.upload.uploadImage")}
            </button>
            {value && (
              <button
                type="button"
                onClick={openCropperForExisting}
                disabled={busy}
                className="btn btn-secondary btn-sm"
              >
                <Crop className="h-4 w-4" /> {t("shared.upload.editCrop")}
              </button>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) openCropperForFile(f);
            }}
          />
          <p className="field-help">{t("shared.upload.hint")}</p>
          {err && <p className="field-error">{err}</p>}
        </div>
      </div>

      {cropSrc && (
        <ImageCropper
          src={cropSrc}
          preset={preset}
          onCancel={() => {
            URL.revokeObjectURL(cropSrc);
            setCropSrc(null);
            if (inputRef.current) inputRef.current.value = "";
          }}
          onConfirm={uploadCropped}
        />
      )}
    </div>
  );
}
