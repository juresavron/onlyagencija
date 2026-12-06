import { getMarket } from "./markets";
import {
  applicationMarketForContext,
  isApplicationMarket,
} from "./application-context";
import { creatorStages, selectedSupport } from "./support-plan";

export const APPLICATION_DRAFT_KEY = "onlyagencija.application-drafts.v1";
export const APPLICATION_DRAFT_MAX_AGE = 2 * 60 * 60 * 1000;
export const APPLICATION_RECEIPT_KEY = "onlyagencija.application-receipt.v1";
export const APPLICATION_RECEIPT_MAX_AGE = 2 * 60 * 60 * 1000;
const MAX_DRAFTS = 6;

export type ApplicationDraftFields = {
  name: string;
  email: string;
  market: string;
  profileUrl: string;
  message: string;
};

export type ApplicationDraftStep = 0 | 1 | 2;

type Draft = {
  context: string;
  savedAt: number;
  values: ApplicationDraftFields;
  step?: ApplicationDraftStep;
  hadPhotos?: boolean;
};
type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export type ActiveApplicationDraft = {
  context: string;
  values: ApplicationDraftFields;
  step: ApplicationDraftStep;
  hadPhotos: boolean;
};

function storedStep(value: unknown): ApplicationDraftStep {
  return value === 1 || value === 2 ? value : 0;
}

/** A reload-safe acknowledgement contains no contact details or photo data. */
export type ApplicationReceipt = {
  reference: string;
  createdAt: number;
  photoCount: number;
};

/** Compare only supported enquiry context, never arbitrary tracking parameters. */
export function applicationDraftContext(query: URLSearchParams) {
  const market = query.get("market") ?? "";
  const stage = query.get("stage") ?? "";
  return JSON.stringify({
    market: getMarket(market) ? market : "",
    services: selectedSupport(
      (query.get("services") ?? query.get("service") ?? "").split(","),
    )
      .map((service) => service.id)
      .sort()
      .join(","),
    stage: creatorStages.some((item) => item.id === stage) ? stage : "",
    intent: query.get("intent") === "directory" ? "directory" : "",
  });
}

function readDrafts(storage: DraftStorage, now: number): Draft[] {
  const raw = storage.getItem(APPLICATION_DRAFT_KEY);
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((draft): draft is Draft => {
      if (!draft || typeof draft !== "object") return false;
      const { context, savedAt, values } = draft;
      if (
        typeof context !== "string" ||
        context.length > 2000 ||
        !Number.isFinite(savedAt) ||
        savedAt > now ||
        now - savedAt >= APPLICATION_DRAFT_MAX_AGE ||
        !values ||
        typeof values !== "object"
      )
        return false;
      const limits = {
        name: 100,
        email: 254,
        market: 50,
        profileUrl: 1000,
        message: 2000,
      };
      return (
        Object.entries(limits).every(
          ([key, limit]) =>
            typeof values[key] === "string" && values[key].length <= limit,
        ) &&
        (!values.market || isApplicationMarket(values.market))
      );
    })
    .map((draft) => ({
      context: draft.context,
      savedAt: draft.savedAt,
      values: draftFields(draft.values),
      step: storedStep(draft.step),
      hadPhotos: draft.hadPhotos === true,
    }))
    .sort((first, second) => first.savedAt - second.savedAt)
    .slice(-MAX_DRAFTS);
}

/** Consent is deliberately never read, written, or restored. */
function draftFields(values: ApplicationDraftFields): ApplicationDraftFields {
  return {
    name: values.name,
    email: values.email,
    market: values.market,
    profileUrl: values.profileUrl,
    message: values.message,
  };
}

export function readApplicationDraft(
  storage: DraftStorage,
  context: string,
  now = Date.now(),
) {
  try {
    const drafts = readDrafts(storage, now);
    // Remove expired personal details when the draft store is next opened.
    try {
      if (drafts.length)
        storage.setItem(APPLICATION_DRAFT_KEY, JSON.stringify(drafts));
      else storage.removeItem(APPLICATION_DRAFT_KEY);
    } catch {
      /* Read-only storage can still restore a valid existing draft. */
    }
    const draft = drafts.find((item) => item.context === context);
    return draft ? draftFields(draft.values) : null;
  } catch {
    return null;
  }
}

export function saveApplicationDraft(
  storage: DraftStorage,
  context: string,
  values: ApplicationDraftFields,
  now = Date.now(),
) {
  try {
    let drafts: Draft[];
    try {
      drafts = readDrafts(storage, now);
    } catch {
      drafts = [];
    }
    drafts = drafts.filter((item) => item.context !== context);
    drafts.push({ context, savedAt: now, values: draftFields(values) });
    storage.setItem(
      APPLICATION_DRAFT_KEY,
      JSON.stringify(drafts.slice(-MAX_DRAFTS)),
    );
    return true;
  } catch {
    return false;
  }
}

export function clearApplicationDraft(
  storage: DraftStorage,
  context: string,
  now = Date.now(),
) {
  try {
    let drafts: Draft[];
    try {
      drafts = readDrafts(storage, now).filter(
        (item) => item.context !== context,
      );
    } catch {
      storage.removeItem(APPLICATION_DRAFT_KEY);
      return true;
    }
    if (drafts.length)
      storage.setItem(APPLICATION_DRAFT_KEY, JSON.stringify(drafts));
    else storage.removeItem(APPLICATION_DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * One active enquiry is discoverable from every application URL. The UI decides
 * explicitly whether to keep it or replace it when an incoming context differs.
 * Legacy context-specific drafts are read here by their latest saved timestamp.
 */
function consistentActiveDraft(draft: Draft): Draft {
  try {
    const parsed: unknown = JSON.parse(draft.context);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return draft;
    const context = parsed as Record<string, unknown>;
    const query = new URLSearchParams();
    for (const key of ["market", "services", "stage", "intent"])
      if (typeof context[key] === "string") query.set(key, context[key]);
    const authoredMarket = getMarket(draft.values.market);
    const incomingMarket = getMarket(query.get("market") ?? "");
    // Preserve validated saved origin metadata. A contradictory incoming link
    // must use the existing resume/start-new flow instead of changing answers.
    const market = applicationMarketForContext(
      authoredMarket?.id ?? incomingMarket?.id,
    );
    if (getMarket(market)) query.set("market", market);
    else query.delete("market");
    return {
      ...draft,
      context: applicationDraftContext(query),
      values: { ...draftFields(draft.values), market },
    };
  } catch {
    // Older opaque context identifiers remain readable by the legacy helpers.
    return draft;
  }
}

export function readActiveApplicationDraft(
  storage: DraftStorage,
  now = Date.now(),
): ActiveApplicationDraft | null {
  try {
    const drafts = readDrafts(storage, now);
    const latest = drafts.at(-1);
    const draft = latest ? consistentActiveDraft(latest) : undefined;
    try {
      if (draft)
        storage.setItem(APPLICATION_DRAFT_KEY, JSON.stringify([draft]));
      else storage.removeItem(APPLICATION_DRAFT_KEY);
    } catch {
      /* Reading a usable draft does not depend on writable storage. */
    }
    return draft
      ? {
          context: draft.context,
          values: draftFields(draft.values),
          // Attachments are memory-only. Both the old review step (1) and the
          // current review step (2) must resume at Photos before reviewing.
          step: draft.step === 1 || draft.step === 2 ? 1 : 0,
          hadPhotos: draft.hadPhotos === true,
        }
      : null;
  } catch {
    return null;
  }
}

export function saveActiveApplicationDraft(
  storage: DraftStorage,
  context: string,
  values: ApplicationDraftFields,
  metadata: Pick<ActiveApplicationDraft, "step" | "hadPhotos">,
  now = Date.now(),
) {
  try {
    const draft = consistentActiveDraft({
      context,
      savedAt: now,
      values: draftFields(values),
      step: storedStep(metadata.step),
      hadPhotos: metadata.hadPhotos === true,
    });
    storage.setItem(APPLICATION_DRAFT_KEY, JSON.stringify([draft]));
    return true;
  } catch {
    return false;
  }
}

export function clearActiveApplicationDraft(storage: DraftStorage) {
  try {
    storage.removeItem(APPLICATION_DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}

function receiptFields(value: unknown, now: number): ApplicationReceipt | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.reference !== "string" ||
    !candidate.reference.trim() ||
    candidate.reference.length > 200 ||
    typeof candidate.createdAt !== "number" ||
    !Number.isFinite(candidate.createdAt) ||
    candidate.createdAt > now ||
    now - candidate.createdAt >= APPLICATION_RECEIPT_MAX_AGE ||
    typeof candidate.photoCount !== "number" ||
    !Number.isInteger(candidate.photoCount) ||
    candidate.photoCount < 0 ||
    candidate.photoCount > 3
  )
    return null;
  return {
    reference: candidate.reference.trim(),
    createdAt: candidate.createdAt,
    photoCount: candidate.photoCount,
  };
}

export function readApplicationReceipt(
  storage: DraftStorage,
  now = Date.now(),
): ApplicationReceipt | null {
  try {
    const raw = storage.getItem(APPLICATION_RECEIPT_KEY);
    if (!raw) return null;
    let receipt: ApplicationReceipt | null = null;
    try {
      receipt = receiptFields(JSON.parse(raw), now);
    } catch {
      /* A malformed acknowledgement is not proof of a confirmed submission. */
    }
    try {
      if (receipt)
        storage.setItem(APPLICATION_RECEIPT_KEY, JSON.stringify(receipt));
      else storage.removeItem(APPLICATION_RECEIPT_KEY);
    } catch {
      /* A valid receipt remains usable in read-only storage. */
    }
    return receipt;
  } catch {
    return null;
  }
}

export function saveApplicationReceipt(
  storage: DraftStorage,
  receipt: ApplicationReceipt,
  now = Date.now(),
) {
  try {
    const safeReceipt = receiptFields(receipt, now);
    if (!safeReceipt) return false;
    storage.setItem(APPLICATION_RECEIPT_KEY, JSON.stringify(safeReceipt));
    return true;
  } catch {
    return false;
  }
}

export function clearApplicationReceipt(storage: DraftStorage) {
  try {
    storage.removeItem(APPLICATION_RECEIPT_KEY);
    return true;
  } catch {
    return false;
  }
}
