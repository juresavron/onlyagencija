import {
  useApplicationI18n,
  localizeApplicationError,
} from "./application-i18n";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useBlocker, useRouter, useRouterState } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  LockKeyhole,
} from "lucide-react";
import { agencyMarkets, getMarket } from "./markets";
import ApplicationPhotos, {
  ApplicationPhotoPreviews,
} from "./ApplicationPhotos";
import {
  MIN_APPLICATION_PHOTOS,
  REQUIRED_APPLICATION_PHOTO_MESSAGE,
  validateApplicationPhotos,
} from "./application-photos";
import {
  applicationBrief,
  creatorStages,
  selectedSupport,
} from "./support-plan";
import { applicationSchema } from "./applications.schema";
import {
  applicationDraftContext,
  clearActiveApplicationDraft,
  clearApplicationReceipt,
  readActiveApplicationDraft,
  readApplicationReceipt,
  saveActiveApplicationDraft,
  saveApplicationReceipt,
  type ApplicationReceipt,
} from "./application-draft";
import "./application-form.css";
import { getPrivacyPolicyCopy } from "./locales/privacy-policy-copy";
const FIELD_NAMES = [
  "name",
  "email",
  "market",
  "profileUrl",
  "message",
  "consent",
  "photos",
];
function queryForContext(context: string) {
  const query = new URLSearchParams();
  try {
    const parsed = JSON.parse(context);
    for (const key of ["market", "services", "stage", "intent"])
      if (typeof parsed[key] === "string" && parsed[key])
        query.set(key, parsed[key]);
  } catch {
    /* Invalid old context has no incoming selections. */
  }
  return query;
}
function contextHref(context: string) {
  const query = queryForContext(context);
  return query.size ? `/apply?${query}` : "/apply";
}
export default function InquiryForm() {
  const i18n = useApplicationI18n();
  const { t } = i18n;
  const STEP_LABELS = [t("stepApplication"), t("stepPhotos"), t("stepReview")];
  const localizedBrief = useCallback(
    (query: URLSearchParams) => {
      const stage = query.get("stage");
      const selected = selectedSupport(
        (query.get("services") ?? query.get("service") ?? "").split(","),
      );
      return [
        query.get("intent") === "directory" ? t("briefDirectory") : "",
        stage && i18n.stageLabel(stage)
          ? t("briefStage", { stage: i18n.stageLabel(stage) })
          : "",
        selected.length
          ? t("briefSupport", {
              services: selected
                .map((service) => i18n.serviceTitle(service.id))
                .join(", "),
            })
          : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    },
    [i18n, t],
  );
  const valuesForContext = useCallback(
    (context: string) => {
      const query = queryForContext(context);
      const market = query.get("market") ?? "";
      return {
        name: "",
        email: "",
        market: getMarket(market) ? market : "",
        profileUrl: "",
        message: localizedBrief(query),
        consent: false,
      };
    },
    [localizedBrief],
  );
  function contextDescription(context: string) {
    const query = queryForContext(context);
    return [
      query.get("intent") === "directory"
        ? t("pageDirectory")
        : t("pageSupport"),
      i18n.marketName(query.get("market") ?? ""),
      ...selectedSupport((query.get("services") ?? "").split(",")).map(
        (service) => i18n.serviceTitle(service.id),
      ),
    ]
      .filter(Boolean)
      .join(" · ");
  }
  const router = useRouter();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const knownMarketId = i18n.agencyCatalog?.marketId;
  const requestedContext = useMemo(() => {
    const query = new URLSearchParams(search);
    if (knownMarketId) query.set("market", knownMarketId);
    return applicationDraftContext(query);
  }, [search, knownMarketId]);
  const [activeContext, setActiveContext] = useState(requestedContext);
  const [loadedContext, setLoadedContext] = useState<string | null>(null);
  const ready = loadedContext === requestedContext;
  const [values, setValues] = useState(() =>
    valuesForContext(requestedContext),
  );
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [files, setFiles] = useState<File[]>([]);
  const [workOpen, setWorkOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [draftSaveState, setDraftSaveState] = useState<
    "memory" | "saved" | "unavailable"
  >("memory");
  const [draftStatus, setDraftStatus] = useState("");
  const [lostPhotos, setLostPhotos] = useState(false);
  const [conflictingDraft, setConflictingDraft] =
    useState<ReturnType<typeof readActiveApplicationDraft>>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [receipt, setReceipt] = useState<ApplicationReceipt | null>(null);
  const [receiptSaved, setReceiptSaved] = useState(false);
  const [failure, setFailure] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");
  const submissionLock = useRef(false);
  const allowLeave = useRef(false);
  const localMarketNavigation = useRef<string | null>(null);
  const activeRequest = useRef<AbortController | null>(null);
  const focusAfterRender = useRef<string | null>(null);
  const failureRef = useRef<HTMLParagraphElement>(null);
  const receiptRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const query = useMemo(() => queryForContext(activeContext), [activeContext]);
  const isDirectory = query.get("intent") === "directory";
  const selectedServices = selectedSupport(
    (query.get("services") ?? "").split(","),
  );
  const selectedStage = creatorStages.find(
    (stage) => stage.id === query.get("stage"),
  );
  const privacyMarket = knownMarketId ?? getMarket(values.market)?.id;
  const policy = getPrivacyPolicyCopy(privacyMarket);
  const withdrawalHref = privacyMarket
    ? `/application/withdraw?market=${encodeURIComponent(privacyMarket)}`
    : "/application/withdraw";
  const returnQuery = queryForContext(activeContext);
  if (privacyMarket) returnQuery.set("market", privacyMarket);
  const privacyParams = new URLSearchParams({
    view: "tab",
    returnTo: returnQuery.size ? `/apply?${returnQuery}` : "/apply",
  });
  if (privacyMarket) privacyParams.set("market", privacyMarket);
  const privacyHref = `/privacy?${privacyParams}`;
  const hasUnsentPhotos = files.length > 0 && !receipt;
  const confirmPhotoLeave = useCallback(() => {
    if (!hasUnsentPhotos || allowLeave.current) return true;
    const leave = window.confirm(t("leavePhotosConfirm"));
    if (leave) allowLeave.current = true;
    return leave;
  }, [hasUnsentPhotos, t]);
  useBlocker({
    shouldBlockFn: ({ current, next }) => {
      // Changing the global market keeps this mounted enquiry and its photos.
      if (localMarketNavigation.current && next.pathname === "/apply")
        return false;
      if (
        current.pathname === next.pathname &&
        JSON.stringify(current.search) === JSON.stringify(next.search)
      )
        return false;
      return !confirmPhotoLeave();
    },
    enableBeforeUnload: () => hasUnsentPhotos && !allowLeave.current,
    disabled: !hasUnsentPhotos,
  });
  useEffect(() => {
    if (!hasUnsentPhotos) return;
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element).closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const destination = new URL(link.href, window.location.href);
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search &&
        destination.hash
      )
        return;
      if (!confirmPhotoLeave()) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [hasUnsentPhotos, confirmPhotoLeave]);
  useEffect(() => {
    if (localMarketNavigation.current === requestedContext) {
      localMarketNavigation.current = null;
      setActiveContext(requestedContext);
      setLoadedContext(requestedContext);
      setDraftStatus("");
      return;
    }
    let restored: ReturnType<typeof readActiveApplicationDraft> = null;
    let confirmed: ApplicationReceipt | null = null;
    try {
      restored = readActiveApplicationDraft(window.sessionStorage);
      confirmed = readApplicationReceipt(window.sessionStorage);
    } catch {
      /* Storage is optional. */
    }
    setReceipt(confirmed);
    setReceiptSaved(!!confirmed);
    setFiles([]);
    setErrors({});
    setFailure("");
    setEditingReview(false);
    setDirty(false);
    allowLeave.current = false;
    const incomingHasContext = [
      ...queryForContext(requestedContext).values(),
    ].some(Boolean);
    if (
      restored &&
      restored.context !== requestedContext &&
      incomingHasContext
    ) {
      setConflictingDraft(restored);
      setHasSavedDraft(true);
      setLoadedContext(requestedContext);
      return;
    }
    setConflictingDraft(null);
    const context = restored?.context ?? requestedContext;
    setActiveContext(context);
    setValues(
      restored
        ? { ...restored.values, consent: false }
        : valuesForContext(context),
    );
    setStep(restored?.step ?? 0);
    setLostPhotos(!!restored?.hadPhotos);
    setHasSavedDraft(!!restored);
    setDraftSaveState(restored ? "saved" : "memory");
    setWorkOpen(
      !!restored?.values.profileUrl ||
        !!restored?.values.message ||
        !!restored?.hadPhotos ||
        !!applicationBrief(queryForContext(context)),
    );
    setDraftStatus(restored ? t("draftRestored") : "");
    if (restored) focusAfterRender.current = "_step";
    setLoadedContext(requestedContext);
  }, [requestedContext, valuesForContext, t]);
  useEffect(() => {
    if (!ready || conflictingDraft || receipt || (!dirty && !hasSavedDraft))
      return;
    let saved = false;
    try {
      saved = saveActiveApplicationDraft(
        window.sessionStorage,
        activeContext,
        values,
        { step, hadPhotos: files.length > 0 || lostPhotos },
      );
    } catch {
      /* Storage is optional. */
    }
    setHasSavedDraft(saved);
    setDraftSaveState(saved ? "saved" : "unavailable");
    if (!saved) setDraftStatus(t("draftUnavailable"));
    else
      setDraftStatus((current) =>
        current === t("draftUnavailable") ? "" : current,
      );
  }, [
    ready,
    conflictingDraft,
    receipt,
    dirty,
    hasSavedDraft,
    activeContext,
    values,
    step,
    files.length,
    lostPhotos,
    t,
  ]);
  useEffect(() => () => activeRequest.current?.abort(), []);
  useEffect(() => {
    if (!ready || pending || conflictingDraft) return;
    let target: HTMLElement | null = null;
    if (receipt) target = receiptRef.current;
    else if (focusAfterRender.current === "_step") target = headingRef.current;
    else if (focusAfterRender.current === "_form") target = failureRef.current;
    else if (focusAfterRender.current)
      target = document.getElementById(
        `application-${focusAfterRender.current}`,
      );
    focusAfterRender.current = null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [
    ready,
    pending,
    conflictingDraft,
    receipt,
    step,
    errors,
    failure,
    workOpen,
  ]);
  function update(key: string, value: string | boolean) {
    if (submissionLock.current) return;
    const nextValues = {
      ...values,
      [key]: value,
      ...(key === "consent" ? {} : { consent: false }),
    };
    setValues(nextValues);
    setDirty(true);
    setErrors((current) => ({ ...current, [key]: "" }));
    setFailure("");
    if (key === "market" && typeof value === "string") {
      const query = queryForContext(activeContext);
      query.delete("market");
      if (getMarket(value)) query.set("market", value);
      const nextContext = applicationDraftContext(query);
      setActiveContext(nextContext);
      // Save before changing locale so restoration cannot read the previous
      // market during the router update. No authored field is discarded.
      try {
        saveActiveApplicationDraft(
          window.sessionStorage,
          nextContext,
          nextValues,
          {
            step,
            hadPhotos: files.length > 0 || lostPhotos,
          },
        );
      } catch {
        /* The mounted values remain usable without browser storage. */
      }
      if (nextContext !== requestedContext) {
        localMarketNavigation.current = nextContext;
        router.history.replace(contextHref(nextContext));
      }
    }
  }
  function updatePhotos(next: File[]) {
    if (submissionLock.current) return;
    setFiles(next);
    setLostPhotos(false);
    setDirty(true);
    setValues((current) => ({ ...current, consent: false }));
    const removedLastOnReview =
      step === 2 && next.length < MIN_APPLICATION_PHOTOS;
    setErrors((current) => ({
      ...current,
      photos: removedLastOnReview ? t("errorPhotoRequired") : "",
      consent: "",
    }));
    if (removedLastOnReview) {
      setStep(1);
      setEditingReview(true);
      focusAfterRender.current = "photos";
    }
    setFailure("");
    allowLeave.current = false;
  }
  function edit(field: "name" | "message" | "photos") {
    focusAfterRender.current = field;
    if (field === "message") setWorkOpen(true);
    setEditingReview(true);
    setStep(field === "photos" ? 1 : 0);
  }
  function resolveDraft(keepSaved: boolean) {
    const saved = conflictingDraft;
    if (!saved) return;
    const context = keepSaved ? saved.context : requestedContext;
    if (!keepSaved) {
      try {
        clearActiveApplicationDraft(window.sessionStorage);
      } catch {
        /* Optional. */
      }
    }
    setActiveContext(context);
    setValues(
      keepSaved
        ? { ...saved.values, consent: false }
        : valuesForContext(context),
    );
    setStep(keepSaved ? saved.step : 0);
    setLostPhotos(keepSaved && saved.hadPhotos);
    setHasSavedDraft(keepSaved);
    setDraftSaveState(keepSaved ? "saved" : "memory");
    setDirty(false);
    setWorkOpen(
      keepSaved
        ? !!saved.values.message || !!saved.values.profileUrl || saved.hadPhotos
        : !!applicationBrief(queryForContext(context)),
    );
    setConflictingDraft(null);
    setDraftStatus(keepSaved ? t("draftKeep") : t("draftNew"));
    focusAfterRender.current = "_step";
    if (keepSaved) router.history.replace(contextHref(context));
  }
  function clearDraft() {
    if (submissionLock.current || !window.confirm(t("draftClearConfirm")))
      return;
    let cleared = false;
    try {
      cleared = clearActiveApplicationDraft(window.sessionStorage);
    } catch {
      /* Clear visible fields too. */
    }
    setValues(valuesForContext(activeContext));
    setFiles([]);
    setLostPhotos(false);
    setDirty(false);
    setHasSavedDraft(false);
    setDraftSaveState(cleared ? "memory" : "unavailable");
    setStep(0);
    setErrors({});
    setFailure("");
    setDraftStatus(cleared ? t("draftCleared") : t("draftClearFailed"));
    focusAfterRender.current = "name";
  }
  function startNew() {
    try {
      clearApplicationReceipt(window.sessionStorage);
      clearActiveApplicationDraft(window.sessionStorage);
    } catch {
      /* Optional. */
    }
    setReceipt(null);
    setReceiptSaved(false);
    setValues(valuesForContext(requestedContext));
    setActiveContext(requestedContext);
    setStep(0);
    setDirty(false);
    setHasSavedDraft(false);
    setDraftSaveState("memory");
    setCopyFeedback("");
    setFiles([]);
    setLostPhotos(false);
    setDraftStatus("");
    setErrors({});
    setFailure("");
    setConflictingDraft(null);
    setEditingReview(false);
    setWorkOpen(!!applicationBrief(queryForContext(requestedContext)));
    allowLeave.current = false;
    focusAfterRender.current = "_step";
  }
  async function copyReceipt() {
    if (!receipt) return;
    const confirmation = `Onlytop Agency\n${t("receiptTitle")}\n${t("receiptReference")}: ${receipt.reference}\n${t("receiptReceived")}: ${new Date(receipt.createdAt).toLocaleString(i18n.locale)}\n${t("receiptPhotos")}: ${receipt.photoCount}`;
    try {
      await navigator.clipboard.writeText(confirmation);
      setCopyFeedback(t("receiptCopied"));
    } catch {
      setCopyFeedback(t("receiptCopyFailed"));
    }
  }
  function downloadReceipt() {
    if (!receipt) return;
    const text = `Onlytop Agency\n${t("receiptTitle")}\n\n${t("receiptReference")}: ${receipt.reference}\n${t("receiptReceived")}: ${new Date(receipt.createdAt).toLocaleString(i18n.locale)}\n${t("receiptPhotos")}: ${receipt.photoCount}\n\n${t("receiptFileDisclaimer")}\n`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "onlytop-agency-application-confirmation.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || conflictingDraft || submissionLock.current) return;
    const profileUrl = /^www\./i.test(values.profileUrl.trim())
      ? `https://${values.profileUrl.trim()}`
      : values.profileUrl;
    const candidate = { ...values, profileUrl };
    const result = applicationSchema.safeParse(candidate);
    const issues: Record<string, string> = {};
    if (!result.success)
      for (const issue of result.error.issues) {
        const field = String(issue.path[0] ?? "_form");
        if (step === 2 || field !== "consent")
          issues[field] ??= localizeApplicationError(issue.message, field, t);
      }
    const photoError =
      step > 0 && files.length < MIN_APPLICATION_PHOTOS
        ? REQUIRED_APPLICATION_PHOTO_MESSAGE
        : validateApplicationPhotos(files);
    if (photoError)
      issues.photos = localizeApplicationError(photoError, "photos", t);
    setErrors(issues);
    if (Object.keys(issues).length) {
      const field =
        Object.keys(issues).find((key) => key !== "consent") ?? "consent";
      if (["profileUrl", "message"].includes(field)) setWorkOpen(true);
      if (field !== "consent") {
        setStep(field === "photos" ? 1 : 0);
        setEditingReview(step === 2 || editingReview);
      }
      focusAfterRender.current = field;
      return;
    }
    if (step < 2) {
      if (profileUrl !== values.profileUrl)
        setValues((current) => ({ ...current, profileUrl }));
      if (step === 1) setLostPhotos(false);
      setStep(
        step === 1 || (editingReview && files.length >= MIN_APPLICATION_PHOTOS)
          ? 2
          : 1,
      );
      setEditingReview(false);
      focusAfterRender.current = "_step";
      setFailure("");
      return;
    }
    if (!result.success) return;
    submissionLock.current = true;
    setPending(true);
    setFailure("");
    const controller = new AbortController();
    activeRequest.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 120000);
    try {
      const multipart = new FormData();
      multipart.append("application", JSON.stringify(result.data));
      for (const file of files) multipart.append("photos", file);
      const response = await fetch("/api/applications", {
        method: "POST",
        body: multipart,
        signal: controller.signal,
      });
      let body: Record<string, unknown> | null = null;
      try {
        const parsed: unknown = await response.json();
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed))
          body = parsed as Record<string, unknown>;
      } catch {
        /* A gateway can return HTML. */
      }
      if (!response.ok) {
        const serverFields: Record<string, string> = {};
        if (body?.fields && typeof body.fields === "object")
          for (const [field, message] of Object.entries(body.fields))
            if (FIELD_NAMES.includes(field) && typeof message === "string")
              serverFields[field] = localizeApplicationError(
                message.slice(0, 300),
                field,
                t,
              );
        setErrors(serverFields);
        const first = Object.keys(serverFields)[0];
        focusAfterRender.current = first ?? "_form";
        if (first && first !== "consent") {
          setStep(first === "photos" ? 1 : 0);
          setEditingReview(true);
        }
        if (first && ["profileUrl", "message"].includes(first))
          setWorkOpen(true);
        setFailure(
          response.status === 503
            ? t("failureUnavailable")
            : first
              ? t("failureFields")
              : t("failureSave"),
        );
        return;
      }
      const reference =
        typeof body?.reference === "string" ? body.reference.trim() : "";
      if (!reference || reference.length > 200) {
        focusAfterRender.current = "_form";
        setFailure(t("failureSave"));
        return;
      }
      const confirmed = {
        reference,
        createdAt: Date.now(),
        photoCount: files.length,
      };
      let saved = false;
      try {
        clearActiveApplicationDraft(window.sessionStorage);
        saved = saveApplicationReceipt(window.sessionStorage, confirmed);
      } catch {
        /* Storage cannot undo a confirmed save. */
      }
      allowLeave.current = true;
      setReceiptSaved(saved);
      setDirty(false);
      setHasSavedDraft(false);
      setFiles([]);
      setReceipt(confirmed);
    } catch {
      focusAfterRender.current = "_form";
      setFailure(
        controller.signal.aborted
          ? t("failureTimeout")
          : t("failureConnection"),
      );
    } finally {
      window.clearTimeout(timeout);
      activeRequest.current = null;
      submissionLock.current = false;
      setPending(false);
    }
  }
  if (receipt)
    return (
      <div
        ref={receiptRef}
        className="application-receipt"
        role="status"
        tabIndex={-1}
        aria-labelledby="application-success-title"
      >
        <span className="application-receipt-icon">
          <Check aria-hidden="true" />
        </span>
        <h2 className="h3" id="application-success-title">
          {t("receiptTitle")}
        </h2>
        <p className="copy">{t("receiptText")}</p>
        <dl className="application-review-values application-receipt-values">
          <dt>{t("receiptReference")}</dt>
          <dd>
            <strong className="application-reference">
              {receipt.reference}
            </strong>
          </dd>
          <dt>{t("receiptReceived")}</dt>
          <dd>{new Date(receipt.createdAt).toLocaleString(i18n.locale)}</dd>
          <dt>{t("receiptPhotos")}</dt>
          <dd>{t("receiptPhotoCount", { count: receipt.photoCount })}</dd>
        </dl>
        <div className="application-receipt-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={downloadReceipt}
          >
            {t("receiptSave")}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={copyReceipt}
          >
            {t("receiptCopy")}
          </button>
        </div>
        <p className="caption" aria-live="polite">
          {copyFeedback}
        </p>
        <p className="caption application-receipt-note">
          {t("receiptNoEmail")}{" "}
          {receiptSaved ? t("receiptStored") : t("receiptSaveBeforeLeave")}
        </p>
        <p className="caption">{t("receiptDisclaimer")}</p>
        <div className="application-receipt-actions">
          <a
            className="btn btn-secondary"
            href={knownMarketId ? `/markets/${knownMarketId}` : "/"}
          >
            {t("receiptBack")}
          </a>
          <button type="button" className="btn btn-ghost" onClick={startNew}>
            {t("receiptNew")}
          </button>
          <a className="btn btn-ghost" href={withdrawalHref}>
            {policy.withdrawalNav}
          </a>
        </div>
      </div>
    );
  if (conflictingDraft)
    return (
      <section
        className="application-draft-choice"
        aria-labelledby="application-draft-choice-title"
      >
        <p className="microlabel">{t("draftExisting")}</p>
        <h2 className="h3" id="application-draft-choice-title">
          {t("draftChoiceTitle")}
        </h2>
        <p className="copy">{t("draftChoiceHelp")}</p>
        <dl className="application-context-comparison">
          <dt>{t("draftSavedEnquiry")}</dt>
          <dd>{contextDescription(conflictingDraft.context)}</dd>
          <dt>{t("draftNewLink")}</dt>
          <dd>{contextDescription(requestedContext)}</dd>
        </dl>
        <div className="application-receipt-actions">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => resolveDraft(true)}
          >
            {t("draftContinue")}
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => resolveDraft(false)}
          >
            {t("draftStart")}
          </button>
        </div>
        <p className="caption">{t("draftChoiceNote")}</p>
      </section>
    );
  const fieldError = (field: string) =>
    errors[field] ? (
      <p className="field-error" id={`application-${field}-error`} role="alert">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;
  return (
    <>
      <noscript>
        <div className="card-base p-4">
          <p className="copy">{t("noJavaScript")}</p>
          <a className="btn btn-secondary mt-3" href={`/apply${search}`}>
            {t("reloadApplication")}
          </a>
        </div>
      </noscript>
      <form
        className="application-form"
        method="post"
        action="/api/applications"
        inert={!ready}
        aria-busy={!ready || pending}
        onSubmit={submit}
        noValidate
        aria-label={t("formLabel")}
      >
        <ol className="application-progress" aria-label={t("progressLabel")}>
          {STEP_LABELS.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? "step" : undefined}
              data-complete={index < step || undefined}
            >
              <span className="application-progress-number" aria-hidden="true">
                {index < step ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <div className="application-step-heading">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className={step === 0 ? "application-first-heading" : "h3"}
            id="application-step-title"
          >
            {step === 1 ? t("photoStepTitle") : STEP_LABELS[step]}
          </h2>
          <p className="caption">
            {step === 0
              ? t(knownMarketId ? "detailsHelpKnownMarket" : "detailsHelp")
              : step === 1
                ? t("photoStepDescription")
                : t("reviewHelp")}
          </p>
        </div>
        {(selectedServices.length > 0 || selectedStage || isDirectory) && (
          <div className="application-context">
            <p className="microlabel">
              {isDirectory ? t("pageDirectory") : t("contextSelection")}
            </p>
            <p className="caption">
              {[
                ...selectedServices.map((service) =>
                  i18n.serviceTitle(service.id),
                ),
                selectedStage ? i18n.stageLabel(selectedStage.id) : undefined,
              ]
                .filter(Boolean)
                .join(" · ") || t("directoryNoListing")}
            </p>
            <p className="caption">{t("contextNote")}</p>
          </div>
        )}
        {(draftStatus || lostPhotos) && (
          <div className="application-recovery" role="status">
            <p className="caption">{draftStatus}</p>
            {lostPhotos && (
              <p className="caption">
                <strong>{t("lostPhotosTitle")}</strong> {t("lostPhotosHelp")}
              </p>
            )}
          </div>
        )}
        <fieldset
          className="application-editable"
          disabled={!ready || pending}
          aria-labelledby="application-step-title"
        >
          <legend className="sr-only">{STEP_LABELS[step]}</legend>
          {step === 0 ? (
            <>
              <div className="application-fields">
                <div className="field">
                  <label className="field-label" htmlFor="application-name">
                    {t("nameLabel")} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    className={`input${errors.name ? " input-error" : ""}`}
                    id="application-name"
                    name="name"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    required
                    maxLength={100}
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? "application-name-error" : undefined
                    }
                  />
                  {fieldError("name")}
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="application-email">
                    {t("emailLabel")} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    className={`input${errors.email ? " input-error" : ""}`}
                    id="application-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    required
                    maxLength={254}
                    aria-invalid={!!errors.email}
                    aria-describedby={`application-email-help${errors.email ? " application-email-error" : ""}`}
                  />
                  <p className="field-help" id="application-email-help">
                    {t("emailHelp")}
                  </p>
                  {fieldError("email")}
                </div>
                {knownMarketId ? (
                  <div
                    className="field application-market-field"
                    id="application-market"
                    tabIndex={-1}
                  >
                    <input type="hidden" name="market" value={values.market} />
                    <p className="field-label">{t("marketLabel")}</p>
                    <p className="copy">{i18n.marketName(values.market)}</p>
                    {fieldError("market")}
                  </div>
                ) : (
                  <>
                    {" "}
                    <div className="field application-market-field">
                      <label
                        className="field-label"
                        htmlFor="application-market"
                      >
                        {t("marketLabel")} <span aria-hidden="true">*</span>
                      </label>
                      <select
                        className={`select${errors.market ? " input-error" : ""}`}
                        id="application-market"
                        name="market"
                        value={values.market}
                        onChange={(event) =>
                          update("market", event.target.value)
                        }
                        required
                        aria-invalid={!!errors.market}
                        aria-describedby={`application-market-help${errors.market ? " application-market-error" : ""}`}
                      >
                        <option value="">{t("marketPlaceholder")}</option>
                        {agencyMarkets.map((market) => (
                          <option key={market.id} value={market.id}>
                            {i18n.marketName(market.id)}
                          </option>
                        ))}
                      </select>
                      <p className="field-help" id="application-market-help">
                        {t("marketHelp")}
                      </p>
                      {fieldError("market")}
                    </div>
                  </>
                )}
              </div>
              <details
                className="application-optional-work"
                open={workOpen}
                onToggle={(event) => setWorkOpen(event.currentTarget.open)}
              >
                <summary>
                  <span>
                    <strong>{t("optionalTitle")}</strong>
                    <span className="caption">{t("optionalSummary")}</span>
                  </span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </summary>
                <div className="application-optional-content">
                  <div className="field">
                    <label
                      className="field-label"
                      htmlFor="application-message"
                    >
                      {t("messageLabel")}{" "}
                      <span className="caption">{t("optional")}</span>
                    </label>
                    <textarea
                      className={`textarea${errors.message ? " input-error" : ""}`}
                      id="application-message"
                      name="message"
                      placeholder={t("messagePlaceholder")}
                      value={values.message}
                      onChange={(event) =>
                        update("message", event.target.value)
                      }
                      rows={3}
                      maxLength={2000}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "application-message-error" : undefined
                      }
                    />
                    {fieldError("message")}
                  </div>
                  <div className="field">
                    <label
                      className="field-label"
                      htmlFor="application-profileUrl"
                    >
                      {t("profileLabel")}{" "}
                      <span className="caption">{t("optional")}</span>
                    </label>
                    <input
                      className={`input${errors.profileUrl ? " input-error" : ""}`}
                      id="application-profileUrl"
                      name="profileUrl"
                      type="url"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder={t("profilePlaceholder")}
                      value={values.profileUrl}
                      onChange={(event) =>
                        update("profileUrl", event.target.value)
                      }
                      maxLength={1000}
                      aria-invalid={!!errors.profileUrl}
                      aria-describedby={`application-profileUrl-help${errors.profileUrl ? " application-profileUrl-error" : ""}`}
                    />
                    <p className="field-help" id="application-profileUrl-help">
                      {t("profileHelp")}
                    </p>
                    {fieldError("profileUrl")}
                  </div>
                </div>
              </details>
            </>
          ) : step === 1 ? (
            <ApplicationPhotos
              files={files}
              onChange={updatePhotos}
              disabled={pending}
              error={errors.photos}
            />
          ) : (
            <>
              <div className="application-review-card">
                <div className="application-review-title">
                  <h3 className="text-sm font-semibold">
                    {t("reviewDetails")}
                  </h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => edit("name")}
                  >
                    {t("editDetails")}
                  </button>
                </div>
                <dl className="application-review-values">
                  <dt>{t("reviewName")}</dt>
                  <dd>{values.name}</dd>
                  <dt>{t("reviewEmail")}</dt>
                  <dd>{values.email}</dd>
                  <dt>{t("reviewMarket")}</dt>
                  <dd>{i18n.marketName(values.market)}</dd>
                </dl>
              </div>
              <div className="application-review-card">
                <div className="application-review-title">
                  <h3 className="text-sm font-semibold">
                    {t("optionalTitle")}
                  </h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => edit("message")}
                  >
                    {values.profileUrl || values.message
                      ? t("editOptional")
                      : t("addOptional")}
                  </button>
                </div>
                {values.profileUrl || values.message ? (
                  <dl className="application-review-values">
                    {values.profileUrl && (
                      <>
                        <dt>{t("reviewProfile")}</dt>
                        <dd>{values.profileUrl}</dd>
                      </>
                    )}
                    {values.message && (
                      <>
                        <dt>{t("reviewNote")}</dt>
                        <dd className="whitespace-pre-wrap">
                          {values.message}
                        </dd>
                      </>
                    )}
                  </dl>
                ) : (
                  <p className="caption">{t("noOptional")}</p>
                )}
              </div>
              <div className="application-review-card">
                <div className="application-review-title">
                  <h3 className="text-sm font-semibold">{t("photoLabel")}</h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => edit("photos")}
                  >
                    {t("editPhotos")}
                  </button>
                </div>
                {files.length > 0 ? (
                  <>
                    <p className="caption">
                      {t("reviewPhotos", { count: files.length })}
                    </p>
                    <ApplicationPhotoPreviews
                      files={files}
                      disabled={pending}
                      onRemove={(index) =>
                        updatePhotos(
                          files.filter((_, position) => position !== index),
                        )
                      }
                    />
                  </>
                ) : (
                  <p className="field-error">{t("errorPhotoRequired")}</p>
                )}
              </div>
              <div className="application-privacy-summary">
                <p className="caption flex items-start gap-2">
                  <LockKeyhole
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t("privacySummary")}</span>
                </p>
                <details className="application-inline-privacy">
                  <summary>{t("privacyInlineTitle")}</summary>
                  <div className="caption">
                    <p>{t("privacyInlineUse")}</p>
                    <p>
                      {policy.operator} {policy.retention}
                    </p>
                    <p>{t("privacyInlineDraft")}</p>
                    <p>{t("privacyInlineAgreement")}</p>
                    <a
                      href={privacyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="application-privacy-link"
                    >
                      {t("privacyFullLink")}
                    </a>
                    <a
                      href={withdrawalHref}
                      className="application-privacy-link"
                    >
                      {policy.withdrawalNav}
                    </a>
                  </div>
                </details>
              </div>
              <label className="application-consent">
                <input
                  id="application-consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={values.consent}
                  onChange={(event) => update("consent", event.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={
                    errors.consent ? "application-consent-error" : undefined
                  }
                />
                <span>{t("consentLabel")}</span>
              </label>
              {fieldError("consent")}
            </>
          )}
        </fieldset>
        {failure && (
          <p
            ref={failureRef}
            tabIndex={-1}
            className="field-error application-failure"
            role="alert"
          >
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            {failure}
          </p>
        )}
        {pending && (
          <p
            className="caption application-saving"
            role="status"
            aria-live="polite"
          >
            {files.length ? t("pendingPhotos") : t("pendingApplication")}
          </p>
        )}
        <div className="application-step-actions">
          {step > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              disabled={!ready || pending}
              onClick={() => {
                focusAfterRender.current = "_step";
                if (step === 2) setEditingReview(true);
                setStep(step === 2 ? 1 : 0);
              }}
            >
              {step === 2 ? t("editPhotos") : t("editApplication")}
            </button>
          )}
          <button
            className="btn btn-primary"
            type="submit"
            disabled={!ready || pending}
          >
            {!ready
              ? t("preparing")
              : pending
                ? files.length
                  ? t("sendingPhotos")
                  : t("saving")
                : step === 0
                  ? editingReview && files.length >= MIN_APPLICATION_PHOTOS
                    ? t("returnReview")
                    : t("continueToPhotos")
                  : step === 1
                    ? t("continueToReview")
                    : t("sendButton")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="application-draft-note">
          <p className="caption">
            {t(
              draftSaveState === "saved"
                ? "draftNote"
                : draftSaveState === "unavailable"
                  ? "draftUnavailableNote"
                  : "draftMemoryNote",
            )}
          </p>
          {(hasSavedDraft || dirty || files.length > 0) && (
            <button
              type="button"
              className="btn btn-ghost"
              disabled={pending}
              onClick={clearDraft}
            >
              {t("clearDraft")}
            </button>
          )}
        </div>
      </form>
    </>
  );
}
