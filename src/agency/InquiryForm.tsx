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
import { validateApplicationPhotos } from "./application-photos";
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

const FIELD_NAMES = [
  "name",
  "email",
  "market",
  "profileUrl",
  "message",
  "consent",
  "photos",
];
const STEP_LABELS = ["Your application", "Review & send"];
const SAVE_FAILURE =
  "We could not confirm your application. Your details are still here. Please try again.";
const CONNECTION_FAILURE =
  "We could not connect to save your application. Check your connection and try again. Your details are still here.";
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
function valuesForContext(context: string) {
  const query = queryForContext(context);
  const market = query.get("market") ?? "";
  return {
    name: "",
    email: "",
    market: getMarket(market) ? market : "",
    profileUrl: "",
    message: applicationBrief(query),
    consent: false,
  };
}
function contextDescription(context: string) {
  const query = queryForContext(context);
  return [
    query.get("intent") === "directory"
      ? "Directory consideration"
      : "Creator support",
    getMarket(query.get("market") ?? "")?.label,
    ...selectedSupport((query.get("services") ?? "").split(",")).map(
      (service) => service.title,
    ),
  ]
    .filter(Boolean)
    .join(" · ");
}

export default function InquiryForm() {
  const router = useRouter();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const requestedContext = useMemo(
    () => applicationDraftContext(new URLSearchParams(search)),
    [search],
  );
  const [activeContext, setActiveContext] = useState(requestedContext);
  const [loadedContext, setLoadedContext] = useState<string | null>(null);
  const ready = loadedContext === requestedContext;
  const [values, setValues] = useState(() =>
    valuesForContext(requestedContext),
  );
  const [step, setStep] = useState<0 | 1>(0);
  const [files, setFiles] = useState<File[]>([]);
  const [workOpen, setWorkOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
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
  const privacyHref = `/privacy?view=tab&returnTo=${encodeURIComponent(contextHref(activeContext))}`;
  const hasUnsentPhotos = files.length > 0 && !receipt;

  const confirmPhotoLeave = useCallback(() => {
    if (!hasUnsentPhotos || allowLeave.current) return true;
    const leave = window.confirm(
      "Leave your selected photos behind? Your written draft stays in this tab, but you will need to choose the photos again.",
    );
    if (leave) allowLeave.current = true;
    return leave;
  }, [hasUnsentPhotos]);
  useBlocker({
    shouldBlockFn: ({ current, next }) => {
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
    setWorkOpen(
      !!restored?.values.profileUrl ||
        !!restored?.values.message ||
        !!restored?.hadPhotos ||
        !!applicationBrief(queryForContext(context)),
    );
    setDraftStatus(
      restored
        ? "Your written draft was restored in this tab. Please review it before sending."
        : "",
    );
    if (restored) focusAfterRender.current = "_step";
    setLoadedContext(requestedContext);
  }, [requestedContext]);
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
    if (!saved)
      setDraftStatus(
        "Draft recovery is unavailable in this browser. Keep this page open until you finish.",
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
    setValues((current) => ({
      ...current,
      [key]: value,
      ...(key === "consent" ? {} : { consent: false }),
    }));
    setDirty(true);
    setErrors((current) => ({ ...current, [key]: "" }));
    setFailure("");
  }
  function updatePhotos(next: File[]) {
    if (submissionLock.current) return;
    setFiles(next);
    setLostPhotos(false);
    setDirty(true);
    setValues((current) => ({ ...current, consent: false }));
    setErrors((current) => ({ ...current, photos: "", consent: "" }));
    setFailure("");
    allowLeave.current = false;
  }
  function edit(field: "name" | "message" | "photos") {
    focusAfterRender.current = field;
    if (field !== "name") setWorkOpen(true);
    setEditingReview(true);
    setStep(0);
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
    setDirty(false);
    setWorkOpen(
      keepSaved
        ? !!saved.values.message || !!saved.values.profileUrl || saved.hadPhotos
        : !!applicationBrief(queryForContext(context)),
    );
    setConflictingDraft(null);
    setDraftStatus(
      keepSaved
        ? "Your saved enquiry is open. The new link has not replaced your choices."
        : "A new enquiry is open. Your previous draft was cleared.",
    );
    focusAfterRender.current = "_step";
    if (keepSaved) router.history.replace(contextHref(context));
  }
  function clearDraft() {
    if (
      submissionLock.current ||
      !window.confirm(
        "Clear this draft and any selected photos? This cannot be undone.",
      )
    )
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
    setStep(0);
    setErrors({});
    setFailure("");
    setDraftStatus(
      cleared
        ? "Your draft was cleared. Any selection from this link is still shown."
        : "The fields were cleared. This browser did not allow the saved draft to be removed.",
    );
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
    const confirmation = `Onlytop Agency application received\nReference: ${receipt.reference}\nReceived: ${new Date(receipt.createdAt).toLocaleString()}\nPhotos received: ${receipt.photoCount}`;
    try {
      await navigator.clipboard.writeText(confirmation);
      setCopyFeedback("Confirmation copied.");
    } catch {
      setCopyFeedback("Select and copy the reference above to keep it.");
    }
  }
  function downloadReceipt() {
    if (!receipt) return;
    const text = `Onlytop Agency application received\n\nReference: ${receipt.reference}\nReceived: ${new Date(receipt.createdAt).toLocaleString()}\nPhotos received: ${receipt.photoCount}\n\nThis confirms a saved application, not acceptance or an agreement.\n`;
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
        if (step === 1 || field !== "consent") issues[field] ??= issue.message;
      }
    const photoError = validateApplicationPhotos(files);
    if (photoError) issues.photos = photoError;
    setErrors(issues);
    if (Object.keys(issues).length) {
      const field = Object.keys(issues)[0];
      if (["profileUrl", "message", "photos"].includes(field))
        setWorkOpen(true);
      if (field !== "consent") {
        setStep(0);
        setEditingReview(step === 1);
      }
      focusAfterRender.current = field;
      return;
    }
    if (step === 0) {
      if (profileUrl !== values.profileUrl)
        setValues((current) => ({ ...current, profileUrl }));
      setLostPhotos(false);
      setStep(1);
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
    const timeout = window.setTimeout(
      () => controller.abort(),
      files.length ? 120000 : 20000,
    );
    try {
      const multipart = files.length ? new FormData() : null;
      if (multipart) {
        multipart.append("application", JSON.stringify(result.data));
        for (const file of files) multipart.append("photos", file);
      }
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: multipart ? undefined : { "Content-Type": "application/json" },
        body: multipart ?? JSON.stringify(result.data),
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
              serverFields[field] = message.slice(0, 300);
        setErrors(serverFields);
        const first = Object.keys(serverFields)[0];
        focusAfterRender.current = first ?? "_form";
        if (first && first !== "consent") {
          setStep(0);
          setEditingReview(true);
        }
        if (first && ["profileUrl", "message", "photos"].includes(first))
          setWorkOpen(true);
        setFailure(
          response.status === 503
            ? "Applications are temporarily unavailable. Your details are still here. Please try again later."
            : first
              ? "Check the highlighted details and try again."
              : SAVE_FAILURE,
        );
        return;
      }
      const reference =
        typeof body?.reference === "string" ? body.reference.trim() : "";
      if (!reference || reference.length > 200) {
        focusAfterRender.current = "_form";
        setFailure(SAVE_FAILURE);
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
          ? "The connection took too long to confirm your application. Your details are still here. Please try again later."
          : CONNECTION_FAILURE,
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
          Application received.
        </h2>
        <p className="copy">
          Your application is saved for internal review. If a further
          conversation is appropriate, we’ll use the contact details you
          provided.
        </p>
        <dl className="application-review-values application-receipt-values">
          <dt>Reference</dt>
          <dd>
            <strong className="application-reference">
              {receipt.reference}
            </strong>
          </dd>
          <dt>Received</dt>
          <dd>{new Date(receipt.createdAt).toLocaleString()}</dd>
          <dt>Photos</dt>
          <dd>{receipt.photoCount} received</dd>
        </dl>
        <div className="application-receipt-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={downloadReceipt}
          >
            Save confirmation
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={copyReceipt}
          >
            Copy confirmation
          </button>
        </div>
        <p className="caption" aria-live="polite">
          {copyFeedback}
        </p>
        <p className="caption application-receipt-note">
          An email receipt is not available.{" "}
          {receiptSaved
            ? "This confirmation stays in this tab for up to 2 hours. You can also save a copy."
            : "Save this confirmation before leaving this page."}
        </p>
        <p className="caption">
          Sending an application does not confirm acceptance, create a directory
          listing, or start an agreement.
        </p>
        <div className="application-receipt-actions">
          <a className="btn btn-secondary" href="/">
            Back to the agency
          </a>
          <button type="button" className="btn btn-ghost" onClick={startNew}>
            Start a new application
          </button>
        </div>
      </div>
    );
  if (conflictingDraft)
    return (
      <section
        className="application-draft-choice"
        aria-labelledby="application-draft-choice-title"
      >
        <p className="microlabel">A draft is already saved in this tab</p>
        <h2 className="h3" id="application-draft-choice-title">
          Continue your saved enquiry?
        </h2>
        <p className="copy">
          This link starts a different enquiry. Choose which one to continue
          before replacing any written details.
        </p>
        <dl className="application-context-comparison">
          <dt>Saved enquiry</dt>
          <dd>{contextDescription(conflictingDraft.context)}</dd>
          <dt>New link</dt>
          <dd>{contextDescription(requestedContext)}</dd>
        </dl>
        <div className="application-receipt-actions">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => resolveDraft(true)}
          >
            Continue saved enquiry
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => resolveDraft(false)}
          >
            Start new enquiry
          </button>
        </div>
        <p className="caption">
          Starting the new enquiry clears the saved draft. Photo files are never
          included in a restored draft.
        </p>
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
          <p className="copy">
            JavaScript is required to send this application. Enable it, then
            reload this page to continue.
          </p>
          <a className="btn btn-secondary mt-3" href={`/apply${search}`}>
            Reload application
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
        aria-label="Creator application"
      >
        <ol className="application-progress" aria-label="Application progress">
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
            {STEP_LABELS[step]}
          </h2>
          <p className="caption">
            {step === 0
              ? "Name, email, and market are required. Everything under Optional details is your choice."
              : "Check your details and optional attachments before sending."}
          </p>
        </div>
        {(selectedServices.length > 0 || selectedStage || isDirectory) && (
          <div className="application-context">
            <p className="microlabel">
              {isDirectory
                ? "Directory consideration"
                : "From your support selection"}
            </p>
            <p className="caption">
              {[
                ...selectedServices.map((service) => service.title),
                selectedStage?.label,
              ]
                .filter(Boolean)
                .join(" · ") ||
                "An application does not create or publish a directory listing."}
            </p>
            <p className="caption">
              Your starting note is included under Optional details. You can
              edit it.
            </p>
          </div>
        )}
        {(draftStatus || lostPhotos) && (
          <div className="application-recovery" role="status">
            <p className="caption">{draftStatus}</p>
            {lostPhotos && (
              <p className="caption">
                <strong>Your photos need to be chosen again.</strong> Photo
                files are not saved in drafts. You can also continue without
                them.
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
                    Name or creator name <span aria-hidden="true">*</span>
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
                    Email address <span aria-hidden="true">*</span>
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
                    For any follow-up about your application.
                  </p>
                  {fieldError("email")}
                </div>
                <div className="field application-market-field">
                  <label className="field-label" htmlFor="application-market">
                    Market for this enquiry <span aria-hidden="true">*</span>
                  </label>
                  <select
                    className={`select${errors.market ? " input-error" : ""}`}
                    id="application-market"
                    name="market"
                    value={values.market}
                    onChange={(event) => update("market", event.target.value)}
                    required
                    aria-invalid={!!errors.market}
                    aria-describedby={`application-market-help${errors.market ? " application-market-error" : ""}`}
                  >
                    <option value="">Select a market</option>
                    {agencyMarkets.map((market) => (
                      <option key={market.id} value={market.id}>
                        {market.label}
                      </option>
                    ))}
                  </select>
                  <p className="field-help" id="application-market-help">
                    Choose the country this application relates to. These are
                    our current markets.
                  </p>
                  {fieldError("market")}
                </div>
              </div>
              <details
                className="application-optional-work"
                open={workOpen}
                onToggle={(event) => setWorkOpen(event.currentTarget.open)}
              >
                <summary>
                  <span>
                    <strong>Optional details</strong>
                    <span className="caption">
                      Your goals, a profile link, or portfolio photos
                    </span>
                  </span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </summary>
                <div className="application-optional-content">
                  <div className="field">
                    <label
                      className="field-label"
                      htmlFor="application-message"
                    >
                      What would you like help with?{" "}
                      <span className="caption">(optional)</span>
                    </label>
                    <textarea
                      className={`textarea${errors.message ? " input-error" : ""}`}
                      id="application-message"
                      name="message"
                      placeholder="For example: a content plan I can keep up with, or help with day-to-day account work."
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
                      Creator profile{" "}
                      <span className="caption">(optional)</span>
                    </label>
                    <input
                      className={`input${errors.profileUrl ? " input-error" : ""}`}
                      id="application-profileUrl"
                      name="profileUrl"
                      type="url"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="https://instagram.com/yourname"
                      value={values.profileUrl}
                      onChange={(event) =>
                        update("profileUrl", event.target.value)
                      }
                      maxLength={1000}
                      aria-invalid={!!errors.profileUrl}
                      aria-describedby={`application-profileUrl-help${errors.profileUrl ? " application-profileUrl-error" : ""}`}
                    />
                    <p className="field-help" id="application-profileUrl-help">
                      A social or subscription profile helps us understand your
                      work.
                    </p>
                    {fieldError("profileUrl")}
                  </div>
                  <ApplicationPhotos
                    files={files}
                    onChange={updatePhotos}
                    disabled={pending}
                    error={errors.photos}
                  />
                </div>
              </details>
            </>
          ) : (
            <>
              <div className="application-review-card">
                <div className="application-review-title">
                  <h3 className="text-sm font-semibold">Your details</h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => edit("name")}
                  >
                    Edit details
                  </button>
                </div>
                <dl className="application-review-values">
                  <dt>Name</dt>
                  <dd>{values.name}</dd>
                  <dt>Email</dt>
                  <dd>{values.email}</dd>
                  <dt>Market</dt>
                  <dd>{getMarket(values.market)?.label}</dd>
                </dl>
              </div>
              <div className="application-review-card">
                <div className="application-review-title">
                  <h3 className="text-sm font-semibold">Optional details</h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => edit("message")}
                  >
                    {values.profileUrl || values.message || files.length
                      ? "Edit optional details"
                      : "Add optional details"}
                  </button>
                </div>
                {values.profileUrl || values.message ? (
                  <dl className="application-review-values">
                    {values.profileUrl && (
                      <>
                        <dt>Profile</dt>
                        <dd>{values.profileUrl}</dd>
                      </>
                    )}
                    {values.message && (
                      <>
                        <dt>Note</dt>
                        <dd className="whitespace-pre-wrap">
                          {values.message}
                        </dd>
                      </>
                    )}
                  </dl>
                ) : (
                  <p className="caption">
                    No profile link or note added. That’s fine.
                  </p>
                )}
                {files.length > 0 ? (
                  <>
                    <div className="application-review-title mt-4">
                      <p className="caption">
                        {files.length} private photo
                        {files.length === 1 ? "" : "s"}. Select a preview to
                        inspect it.
                      </p>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => edit("photos")}
                      >
                        Add photos
                      </button>
                    </div>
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
                  <p className="caption mt-3">No portfolio photos added.</p>
                )}
              </div>
              <div className="application-privacy-summary">
                <p className="caption flex items-start gap-2">
                  <LockKeyhole
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Your details and optional photos are for internal
                    application review. They are not published in the directory.
                  </span>
                </p>
                <details className="application-inline-privacy">
                  <summary>How your application is used</summary>
                  <div className="caption">
                    <p>
                      Onlytop Agency uses what you send to understand your goals
                      and review whether its services fit. Any follow-up uses
                      the contact details you provide.
                    </p>
                    <p>
                      Written drafts stay in this tab for up to 2 hours. Photo
                      files and consent are not included. Do not send passwords,
                      identity documents, payment details, or sensitive images.
                    </p>
                    <p>
                      Sending an application does not create a public profile or
                      start an agreement.
                    </p>
                    <a
                      href={privacyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="application-privacy-link"
                    >
                      Full application privacy notice (new tab)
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
                <span>
                  I agree to Onlytop Agency reviewing my application and any
                  photos I choose to send, as described in the application
                  privacy notice.
                </span>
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
            {files.length
              ? "Uploading photos and saving your application. Please keep this page open."
              : "Saving your application. Please keep this page open."}
          </p>
        )}
        <div className="application-step-actions">
          {step === 1 && (
            <button
              type="button"
              className="btn btn-secondary"
              disabled={!ready || pending}
              onClick={() => edit("name")}
            >
              Edit application
            </button>
          )}
          <button
            className="btn btn-primary"
            type="submit"
            disabled={!ready || pending}
          >
            {!ready
              ? "Preparing application…"
              : pending
                ? files.length
                  ? "Sending photos and application…"
                  : "Saving application…"
                : step === 0
                  ? editingReview
                    ? "Return to review"
                    : "Review application"
                  : "Send application"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="application-draft-note">
          <p className="caption">
            Written details are saved in this tab for up to 2 hours. Photos and
            consent are never saved in a draft.
          </p>
          {(hasSavedDraft || dirty || files.length > 0) && (
            <button
              type="button"
              className="btn btn-ghost"
              disabled={pending}
              onClick={clearDraft}
            >
              Clear draft
            </button>
          )}
        </div>
      </form>
    </>
  );
}
