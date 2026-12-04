/**
 * Accepts a Telegram username or a dialable WhatsApp number, and is deliberately
 * loose about both.
 *
 * The field exists so a human can be reached, so the only failure that matters
 * is a value nobody could act on. A strict pattern would be the worse bug here:
 * national numbering plans differ in length, grouping and trunk prefixes, and
 * this one form is served in 18 languages across 25 countries — every rule
 * tight enough to reject junk also rejects somebody's real number. Empty is
 * caught by this same refine, so the field is required without a separate
 * min(1) whose message would fire first and read as the wrong error.
 */
export function isReachableMessenger(value: string): boolean {
  const handle = value.replace(
    /^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\//i,
    "",
  );
  // Telegram usernames: 5-32 chars, letters/digits/underscore, optional "@",
  // and they must START WITH A LETTER — Telegram's own rule, and the reason
  // this is not simply [A-Za-z0-9_]{5,32}: an all-digit string like "12345" is
  // too short to dial but would otherwise pass as a username, so a value
  // nobody can be reached on would satisfy a required field.
  if (/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(handle)) return true;
  // Otherwise treat it as a phone number: enough digits to dial, and nothing
  // in it that a phone number never contains.
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && /^\+?[\d\s().-]+$/.test(value);
}
