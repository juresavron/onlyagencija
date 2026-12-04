import { useCallback, useEffect, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Loader2, RotateCcw, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { COVER_IMAGE_CLASS } from "@/components/coverImage";
import { useT } from "@/hooks/useTenant";

export type CropPreset = "profile" | "cover";

type Translate = ReturnType<typeof useT>;

type Props = {
  src: string; // object URL or remote URL
  preset: CropPreset;
  onCancel: () => void;
  onConfirm: (blob: Blob) => Promise<void> | void;
};

const PRESET = {
  profile: {
    aspect: 4 / 5,
    outW: 800,
    outH: 1000,
    labelKey: "shared.cropper.presetProfile",
  },
  cover: {
    aspect: 8 / 3,
    outW: 1600,
    outH: 600,
    labelKey: "shared.cropper.presetCover",
  },
} as const;

const WEBP_QUALITY = 0.85;

async function loadImage(url: string, t: Translate): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(t("shared.cropper.loadError")));
    img.src = url;
  });
}

async function cropToWebp(
  src: string,
  area: Area,
  outW: number,
  outH: number,
  t: Translate,
): Promise<Blob> {
  const img = await loadImage(src, t);
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(t("shared.cropper.canvasError"));
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, outW, outH);
  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) =>
        b ? resolve(b) : reject(new Error(t("shared.cropper.encodeError"))),
      "image/webp",
      WEBP_QUALITY,
    );
  });
}

export function ImageCropper({ src, preset, onCancel, onConfirm }: Props) {
  const t = useT();
  const cfg = PRESET[preset];
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pixelArea, setPixelArea] = useState<Area | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onCropComplete = useCallback((_: Area, areaPx: Area) => {
    setPixelArea(areaPx);
  }, []);

  // Live preview canvas: regenerate a small preview when crop area changes
  useEffect(() => {
    let cancelled = false;
    let url: string | null = null;
    if (!pixelArea) return;
    (async () => {
      try {
        const blob = await cropToWebp(
          src,
          pixelArea,
          cfg.outW / 2,
          cfg.outH / 2,
          t,
        );
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        setPreviewUrl(url);
      } catch {
        // ignore preview errors
      }
    })();
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
    // `t` is deliberately omitted: it gets a fresh identity every render and
    // is only used for error messages that this preview path swallows anyway.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixelArea, src, cfg.outW, cfg.outH]);

  async function handleConfirm() {
    if (!pixelArea) return;
    setBusy(true);
    setErr(null);
    try {
      const blob = await cropToWebp(src, pixelArea, cfg.outW, cfg.outH, t);
      await onConfirm(blob);
    } catch (e) {
      setErr(e instanceof Error ? e.message : t("shared.cropper.error"));
    } finally {
      // Always — not only in the catch. A rejection anywhere left Save
      // permanently disabled and spinning with no way to retry. The dialog
      // deliberately stays OPEN on failure so the same crop can just be saved
      // again once the cause is fixed.
      setBusy(false);
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(o) => {
        if (!o) onCancel();
      }}
    >
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        overlayClassName="bg-foreground/60 backdrop-blur-sm"
        className="flex max-h-[92vh] w-full max-w-5xl flex-col gap-0 overflow-hidden rounded-2xl border-border bg-card p-0 shadow-2xl sm:rounded-2xl [&>button]:hidden"
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <div>
            <DialogTitle className="text-sm font-semibold leading-5 tracking-normal text-foreground">
              {t("shared.cropper.title")}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {t("shared.cropper.subtitle", {
                preset: t(cfg.labelKey),
                w: cfg.outW,
                h: cfg.outH,
              })}
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label={t("shared.cropper.close")}
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-4 overflow-auto p-5 lg:grid-cols-[1fr_280px]">
          {/* Crop surface */}
          <div className="space-y-3">
            <div className="relative h-[min(420px,50vh)] overflow-hidden rounded-xl bg-muted">
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={cfg.aspect}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                objectFit="contain"
                showGrid
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground">
                {t("shared.cropper.zoom")}
              </label>
              <input
                type="range"
                min={1}
                max={4}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 accent-[var(--primary)]"
              />
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setCrop({ x: 0, y: 0 });
                }}
                className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" /> {t("shared.cropper.reset")}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {t("shared.cropper.dragHint")}
            </p>
          </div>

          {/* Live previews — match public renders */}
          <aside className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("shared.cropper.preview")}
            </p>
            {preset === "profile" ? (
              <ProfilePreviews url={previewUrl} />
            ) : (
              <CoverPreviews url={previewUrl} />
            )}
          </aside>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-border px-5 py-3">
          <span className="text-xs text-destructive">{err}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary btn-sm"
              disabled={busy}
            >
              {t("shared.cropper.cancel")}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!pixelArea || busy}
              className="btn btn-primary btn-sm"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {busy ? t("shared.cropper.saving") : t("shared.cropper.save")}
            </button>
          </div>
        </footer>
      </DialogContent>
    </Dialog>
  );
}

function ProfilePreviews({ url }: { url: string | null }) {
  const t = useT();
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1.5 text-[11px] text-muted-foreground">
          {t("shared.cropper.previewCard")}
        </p>
        <div
          className="overflow-hidden rounded-xl border border-border bg-muted"
          style={{ width: 180 }}
        >
          <div className="relative aspect-[4/5] bg-muted">
            {url && <img src={url} alt="" className={COVER_IMAGE_CLASS} />}
          </div>
          <div className="p-2">
            <div className="h-2 w-2/3 rounded bg-muted-foreground/30" />
            <div className="mt-1.5 h-2 w-1/2 rounded bg-muted-foreground/20" />
          </div>
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-[11px] text-muted-foreground">
          {t("shared.cropper.previewAvatar")}
        </p>
        <div className="h-20 w-20 overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
          {url && <img src={url} alt="" className={COVER_IMAGE_CLASS} />}
        </div>
      </div>
    </div>
  );
}

function CoverPreviews({ url }: { url: string | null }) {
  const t = useT();
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1.5 text-[11px] text-muted-foreground">
          {t("shared.cropper.previewMobileHero")}
        </p>
        <div
          className="relative h-16 w-full overflow-hidden rounded-lg bg-muted"
          style={{ maxWidth: 220 }}
        >
          {url && <img src={url} alt="" className={COVER_IMAGE_CLASS} />}
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background" />
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-[11px] text-muted-foreground">
          {t("shared.cropper.previewDesktopHero")}
        </p>
        <div className="relative h-24 w-full overflow-hidden rounded-lg bg-muted">
          {url && <img src={url} alt="" className={COVER_IMAGE_CLASS} />}
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background" />
        </div>
      </div>
    </div>
  );
}
