/**
 * Which fields a creator row still needs before it can be saved.
 *
 * This is the gate every creator passes through on the way to a live site, and
 * it was inline in CreatorForm's render — computed, counted per tab, used to
 * disable the primary button and to name the gaps in a toast, and covered by
 * nothing. Moving it out changes no behaviour; it makes the two rules below
 * testable, which matters because both are easy to "tidy" into something wrong.
 */

export type RequiredTab = "basic" | "media" | "details" | "seo";

export type MissingField = { label: string; tab: RequiredTab };

/** The subset of a creator row this gate reads. */
export type RequiredInput = {
  site_id: string;
  name: string;
  handle: string;
  city: string;
  age: number;
  profile_url: string;
  joined: string;
  image: string;
  cover: string;
  likes: string;
  posts: number;
  media: number;
  categories: string[];
  bio: string;
  description: string;
  bio_long: string;
};

/**
 * Missing required fields, in tab order.
 *
 * TWO TIERS, and the split is the whole design:
 *
 * - Core identity (site, name, handle, city, age) is required on CREATE AND
 *   EDIT. A creator cannot meaningfully exist without it.
 * - Everything else is required on CREATE ONLY, so a quick edit to a legacy row
 *   — flipping visibility, fixing a price — is not blocked by a field that was
 *   optional when that row was first saved. Enforcing full completeness on edit
 *   would make old rows uneditable without a content project first, which in
 *   practice means they stop being edited at all.
 *
 * Two deliberate omissions that look like oversights:
 * - `subscribers` is NOT required. OnlyFans hides it for many creators, so
 *   blank is a real "undisclosed" state rather than missing data.
 * - `price_full` is NOT required. It is only meaningful when a discount exists,
 *   and requiring it would push operators into setting it equal to `price` —
 *   which the profile refuses to draw and the data gate rejects.
 */
export function missingRequiredFields(
  f: RequiredInput,
  isNew: boolean,
): MissingField[] {
  const m: MissingField[] = [];
  const blank = (s: string) => !s.trim();

  if (!f.site_id) m.push({ label: "Site", tab: "basic" });
  if (blank(f.name)) m.push({ label: "Name", tab: "basic" });
  if (blank(f.handle)) m.push({ label: "Handle", tab: "basic" });
  if (blank(f.city)) m.push({ label: "City", tab: "basic" });
  // Written as `!(age >= 18)` rather than `age < 18` so NaN — which is what an
  // emptied number input produces — counts as missing instead of slipping
  // through a comparison that is false for every NaN.
  if (!(f.age >= 18)) m.push({ label: "Age (18+)", tab: "basic" });

  if (isNew) {
    if (blank(f.profile_url)) m.push({ label: "OnlyFans link", tab: "basic" });
    if (blank(f.joined)) m.push({ label: "Active since", tab: "basic" });
    if (blank(f.image)) m.push({ label: "Profile image", tab: "media" });
    if (blank(f.cover)) m.push({ label: "Cover image", tab: "media" });
    if (blank(f.likes)) m.push({ label: "Likes", tab: "details" });
    if (!(f.posts > 0)) m.push({ label: "Posts", tab: "details" });
    if (!(f.media > 0)) m.push({ label: "Media", tab: "details" });
    if (f.categories.length === 0)
      m.push({ label: "Categories", tab: "details" });
    if (blank(f.bio)) m.push({ label: "Short bio", tab: "seo" });
    if (blank(f.description)) m.push({ label: "Description", tab: "seo" });
    if (blank(f.bio_long)) m.push({ label: "Long bio", tab: "seo" });
  }
  return m;
}

/** How many required fields are still missing on each tab. */
export function missingByTab(
  missing: readonly MissingField[],
): Record<RequiredTab, number> {
  const counts: Record<RequiredTab, number> = {
    basic: 0,
    media: 0,
    details: 0,
    seo: 0,
  };
  for (const m of missing) counts[m.tab] += 1;
  return counts;
}
