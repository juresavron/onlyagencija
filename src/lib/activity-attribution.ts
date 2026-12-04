// Credit the live-activity banner for the clicks it sets up.
//
// The banner has three outcomes, and only two of them were ever measurable:
// its own OnlyFans CTA (placement 'activity_toast') and its card body
// (link_type 'profile'). The third — banner sends the visitor to the profile
// page, and she subscribes from the profile's own CTA — landed as an ordinary
// 'hero_cta' click with nothing tying it back. That is the outcome the widget
// exists for, so on the numbers the banner looked like it produced browsing
// and no revenue.
//
// The fix is a note the banner leaves when it navigates, which the profile
// page reads when an outbound click happens there. Three properties matter:
//
//   creator-scoped — the banner promoted ONE creator; a click on some other
//                    profile the visitor found on her own is not its work.
//   time-boxed     — a decision made twenty minutes later, after browsing the
//                    whole directory, is not the banner's either.
//   session-scoped — sessionStorage, so it dies with the tab and never
//                    survives into tomorrow's visit the way localStorage
//                    attribution silently does.
//
// The rules live in pure functions so the expiry and creator-match behaviour
// is testable without a DOM.

import { isBrowser } from "@/lib/env";

/** The only assist surface today. Mirrors ALLOWED_ASSIST in track-event. */
export const TOAST_ASSIST = "activity_toast";

/**
 * How long the banner keeps credit after sending a visitor to a profile.
 * Ten minutes: long enough to read the profile and decide, short enough that
 * a click after a browsing detour is honestly nobody's assist.
 */
export const ASSIST_TTL_MS = 10 * 60 * 1000;

const KEY = "oh_toast_assist";

export type AssistNote = { slug: string; at: number };

/** Serialized form, kept tiny — this is written on every banner click. */
export function encodeNote(note: AssistNote): string {
  return `${note.at}|${note.slug}`;
}

export function decodeNote(raw: string | null): AssistNote | null {
  if (!raw) return null;
  const sep = raw.indexOf("|");
  if (sep < 1) return null;
  const at = Number(raw.slice(0, sep));
  const slug = raw.slice(sep + 1);
  if (!Number.isFinite(at) || !slug) return null;
  return { slug, at };
}

/**
 * Does this note credit the banner for a click on `slug` right now? A note
 * from the future (clock change, edited storage) is rejected rather than
 * trusted forever.
 */
export function noteCredits(
  note: AssistNote | null,
  slug: string,
  now: number,
): boolean {
  if (!note || note.slug !== slug) return false;
  const age = now - note.at;
  return age >= 0 && age <= ASSIST_TTL_MS;
}

function session(): Storage | null {
  if (!isBrowser()) return null;
  try {
    // Present-but-throwing is a real state (Safari private mode), so probe.
    const s = window.sessionStorage;
    const k = "__oh_ss_probe__";
    s.setItem(k, "1");
    s.removeItem(k);
    return s;
  } catch {
    return null;
  }
}

/** Called by the banner as it navigates to a creator's profile. */
export function markToastVisit(slug: string, now: number = Date.now()): void {
  const s = session();
  if (!s || !slug) return;
  try {
    s.setItem(KEY, encodeNote({ slug, at: now }));
  } catch {
    /* storage full or blocked — attribution is not worth an exception */
  }
}

/**
 * The assist to attach to a click on `slug`, or null. Non-consuming: a
 * visitor who opens OnlyFans twice from the same banner-sent visit was sent
 * there twice by the banner.
 */
export function toastAssist(
  slug: string,
  now: number = Date.now(),
): typeof TOAST_ASSIST | null {
  const s = session();
  if (!s) return null;
  try {
    return noteCredits(decodeNote(s.getItem(KEY)), slug, now)
      ? TOAST_ASSIST
      : null;
  } catch {
    return null;
  }
}
