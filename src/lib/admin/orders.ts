/**
 * Promotion-order helpers for /admin/orders.
 *
 * The order list IS the payment workflow (v1 checkout is order + invoice), so
 * the row has to carry everything the operator needs to raise that invoice:
 * a reference to quote, which site and package was bought, how much, who to
 * bill, which profiles were bought for — and whether the same person already
 * ordered the same thing minutes earlier. The last one is not cosmetic: a
 * buyer who double-submits the funnel produces two identical rows, and
 * invoicing both is a refund and a chargeback.
 *
 * Everything here is pure and date-injectable so it can be tested without a
 * database or a clock.
 */

/** The columns these helpers read. The route's row type is a superset. */
export type OrderLike = {
  id: string;
  email: string;
  package: string;
  price_eur: number;
  status: string;
  created_at: string;
};

/** Status flow, in the order the operator walks it. */
export const ORDER_STATUSES = [
  "new",
  "invoiced",
  "paid",
  "live",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

/**
 * Package keys are what promo_orders stores (the funnel deliberately keeps the
 * tier names untranslated); these are the labels the funnel shows the buyer, so
 * the admin and the buyer's own order confirmation say the same word.
 */
const PACKAGE_LABELS: Record<string, string> = {
  starter: "Starter",
  professional: "Professional",
  elite: "Elite",
  agency: "Agency",
};

export function packageLabel(key: string): string {
  return PACKAGE_LABELS[key] ?? key;
}

/** Next step in the pipeline, or null at the end of the line. */
export function nextStatus(status: string): OrderStatus | null {
  const i = (ORDER_STATUSES as readonly string[]).indexOf(status);
  if (i < 0 || status === "cancelled") return null;
  const next = ORDER_STATUSES[i + 1];
  return next && next !== "cancelled" ? next : null;
}

/**
 * Short human reference for an order — the string that goes on the invoice and
 * in the payment email. The full uuid is unquotable over the phone and wraps
 * in every layout; eight hex characters are unique enough for a list that will
 * never hold more than a few thousand rows.
 */
export function orderRef(id: string): string {
  return id.replace(/-/g, "").slice(0, 8).toUpperCase();
}

/**
 * Prices are EUR list prices, whole euros in practice. Formatted with grouping
 * so €1,299 does not read as €1299 at a glance, and with decimals only when
 * the amount actually has them.
 */
export function formatEur(amount: number): string {
  const n = Number(amount);
  if (!Number.isFinite(n)) return "—";
  const decimals = Number.isInteger(n) ? 0 : 2;
  try {
    return new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(n);
  } catch {
    return `€${n.toFixed(decimals)}`;
  }
}

/**
 * The buyer types the profiles they want promoted into one free-text box, and
 * they separate them however they like: commas, newlines, semicolons, pipes.
 * Split on those only — never on spaces, because "Ana Castro" is one profile,
 * not two. Leading @ and the onlyfans.com prefix are stripped for display.
 */
export function splitHandles(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of (raw ?? "").split(/[,;\n|]+/)) {
    const h = part.trim().replace(/^@+/, "");
    if (!h) continue;
    const key = h.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(h);
  }
  return out;
}

/**
 * Link target for a handle, or null when the text is not linkable — buyers do
 * write things like "all three of my accounts", and a link to
 * onlyfans.com/all three of my accounts is worse than no link.
 */
export function handleUrl(handle: string): string | null {
  const h = handle.trim().replace(/^@+/, "");
  if (!h) return null;
  if (/^https?:\/\//i.test(h)) return h;
  if (/^(www\.)?onlyfans\.com\//i.test(h))
    return `https://${h.replace(/^www\./i, "")}`;
  if (/^[a-z0-9._-]{2,50}$/i.test(h)) return `https://onlyfans.com/${h}`;
  return null;
}

export type OrderFlags = {
  /** 1-based position among this email's orders, oldest first. */
  sequence: number;
  /** How many orders this email has placed, in the loaded window. */
  emailOrders: number;
  /**
   * Live orders sharing this email AND package inside
   * {@link DUPLICATE_WINDOW_MS}, this one included — almost always one buyer
   * submitting the funnel twice, not two purchases. 1 means no twin.
   */
  duplicates: number;
  /** Shorthand for `duplicates > 1`. */
  duplicate: boolean;
};

/** A resubmitted funnel lands within minutes; an hour is generous. */
export const DUPLICATE_WINDOW_MS = 60 * 60 * 1000;

/**
 * Per-order repeat/duplicate flags, keyed by order id. Cancelled orders still
 * count as history (a buyer who cancelled and reordered IS a repeat), but they
 * never raise a duplicate warning — there is nothing left to double-invoice.
 */
export function flagOrders(
  orders: readonly OrderLike[],
): Map<string, OrderFlags> {
  const byEmail = new Map<string, OrderLike[]>();
  for (const o of orders) {
    const key = (o.email ?? "").trim().toLowerCase();
    const bucket = byEmail.get(key);
    if (bucket) bucket.push(o);
    else byEmail.set(key, [o]);
  }

  const flags = new Map<string, OrderFlags>();
  for (const bucket of byEmail.values()) {
    const sorted = [...bucket].sort(
      (a, b) => time(a.created_at) - time(b.created_at),
    );
    sorted.forEach((o, i) => {
      const t = time(o.created_at);
      const duplicates =
        o.status === "cancelled"
          ? 1
          : sorted.filter(
              (other) =>
                other.status !== "cancelled" &&
                other.package === o.package &&
                Math.abs(time(other.created_at) - t) <= DUPLICATE_WINDOW_MS,
            ).length;
      flags.set(o.id, {
        sequence: i + 1,
        emailOrders: sorted.length,
        duplicates,
        duplicate: duplicates > 1,
      });
    });
  }
  return flags;
}

/** Unparseable timestamps sort last and never pair as duplicates. */
function time(iso: string): number {
  const t = new Date(iso).getTime();
  return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
}

export type OrderTotals = {
  /** Row count per status; every status is present, zero included. */
  counts: Record<OrderStatus, number>;
  /** € per status, same shape — cancelled money is tracked but never summed in. */
  eur: Record<OrderStatus, number>;
  /** Ordered but not yet paid — new + invoiced. */
  pipelineEur: number;
  /** Money in — paid + live. */
  collectedEur: number;
  /** Of that, what is actually delivered and running. */
  liveEur: number;
  total: number;
};

export function orderTotals(orders: readonly OrderLike[]): OrderTotals {
  const zeroes = () =>
    Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<
      OrderStatus,
      number
    >;
  const counts = zeroes();
  const eur = zeroes();

  for (const o of orders) {
    if (!(o.status in counts)) continue;
    const status = o.status as OrderStatus;
    const price = Number(o.price_eur);
    counts[status] += 1;
    eur[status] += Number.isFinite(price) ? price : 0;
  }

  return {
    counts,
    eur,
    pipelineEur: eur.new + eur.invoiced,
    collectedEur: eur.paid + eur.live,
    liveEur: eur.live,
    total: orders.length,
  };
}

/**
 * Free-text filter over everything on the card, including the order reference —
 * the operator searches for whatever they have in hand, which is as often a
 * reference off an invoice or a handle off a DM as it is a name.
 */
export function matchesQuery(
  o: OrderLike & { name?: string; handle?: string; message?: string },
  query: string,
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    o.name,
    o.email,
    o.handle,
    o.message,
    packageLabel(o.package),
    o.package,
    o.status,
    orderRef(o.id),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  // Every whitespace-separated term must hit, so "ana starter" narrows.
  return q.split(/\s+/).every((term) => hay.includes(term.replace(/^#/, "")));
}

/**
 * Coarse "how long ago" for the list. Hand-rolled rather than Intl-based to
 * match src/lib/format.ts: this renders next to the exact timestamp, which
 * stays the source of truth — the relative form is only there so a fresh order
 * is obvious without doing arithmetic.
 */
export function relativeTime(iso: string, now: number = Date.now()): string {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "";
  const secs = Math.round((now - t) / 1000);
  if (secs < 0) return "just now";
  if (secs < 45) return "just now";
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return plural(days, "day");
  const weeks = Math.round(days / 7);
  if (days < 31) return plural(weeks, "week");
  const months = Math.round(days / 30);
  if (days < 365) return plural(months, "month");
  return plural(Math.round(days / 365), "year");
}

function plural(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}

export type InvoiceMailOrder = OrderLike & {
  name: string;
  handle: string;
  buyer_type: string;
};

/**
 * Pre-filled payment email — the single action this page exists to make fast.
 * Every figure the buyer needs to recognise the order is in the body already,
 * so the operator only pastes their payment details and sends.
 *
 * Agency orders quote "from €X": their scope is custom by definition and the
 * funnel showed the buyer a starting price, so the mail must not read as a
 * final total the operator would then have to walk back.
 */
export function invoiceMailto(
  o: InvoiceMailOrder,
  site: { name?: string; domain?: string } = {},
): string {
  const who = site.name || site.domain || "the network";
  const ref = orderRef(o.id);
  const price = formatEur(Number(o.price_eur));
  const amount = o.buyer_type === "agency" ? `from ${price}` : price;
  const subject = `Your ${packageLabel(o.package)} promotion — order #${ref}`;
  const body = [
    `Hi ${firstName(o.name)},`,
    "",
    `Thanks for your promotion order on ${who}. Here are the details:`,
    "",
    `Order:    #${ref}`,
    `Package:  ${packageLabel(o.package)} (${o.buyer_type})`,
    `Amount:   ${amount}`,
    `Profiles: ${o.handle}`,
    "",
    "Payment details:",
    "[add payment instructions]",
    "",
    "As soon as the payment lands I'll set the placement live and confirm here.",
    "",
    `— ${who}`,
  ].join("\n");
  return `mailto:${o.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** First word of the name, for the email greeting. */
export function firstName(name: string): string {
  return (name ?? "").trim().split(/\s+/)[0] || "there";
}

/**
 * The profile the funnel collected with the order. Every field maps 1:1 onto
 * public.creators — this is the intake form for the creator row the operator
 * still creates by hand.
 */
export type OrderIntake = {
  profile_name: string;
  age: number | null;
  city: string;
  bio: string;
  photo_url: string;
  cover_url: string;
  instagram: string;
  tiktok: string;
  telegram: string;
  twitter: string;
  languages: string[];
  categories: string[];
  price_usd: number | null;
  free_trial: boolean;
  subscribers: string;
  likes: string;
  posts: string;
  media_count: string;
  joined: string;
};

/**
 * Whether this order carries a profile at all. Agency orders never do (their
 * roster is negotiated by email) and neither do rows placed before the intake
 * step existed — both should render as an ordinary order, not as an intake
 * panel full of dashes.
 */
export function hasIntake(o: Partial<OrderIntake>): boolean {
  return Boolean(
    o.profile_name?.trim() ||
    o.photo_url ||
    o.cover_url ||
    o.bio?.trim() ||
    o.city?.trim() ||
    o.age ||
    o.languages?.length ||
    o.categories?.length ||
    o.instagram?.trim() ||
    o.tiktok?.trim() ||
    o.telegram?.trim() ||
    o.twitter?.trim() ||
    o.price_usd != null ||
    o.subscribers?.trim() ||
    o.joined,
  );
}

/**
 * The intake as one pasteable block. Creating the creator is still a hand
 * job in /admin, and the alternative to this button is the operator copying
 * fourteen values one at a time out of a card. Blank fields are omitted
 * rather than rendered as dashes — a shorter block is easier to work from
 * than a complete one padded with nothing.
 */
export function profileSummary(
  o: OrderIntake & { handle?: string; name?: string; email?: string },
): string {
  const rows: [string, string][] = [
    ["Name", o.profile_name || o.name || ""],
    ["Handle", o.handle ?? ""],
    ["Age", o.age ? String(o.age) : ""],
    ["City", o.city],
    ["Languages", (o.languages ?? []).join(", ")],
    ["Categories", (o.categories ?? []).join(", ")],
    [
      "Price",
      o.price_usd == null
        ? ""
        : `$${o.price_usd}${o.free_trial ? " (free trial)" : ""}`,
    ],
    ["Subscribers", o.subscribers],
    ["Likes", o.likes],
    ["Posts", o.posts],
    ["Media", o.media_count],
    ["On OF since", o.joined],
    ["Instagram", o.instagram],
    ["TikTok", o.tiktok],
    ["Telegram", o.telegram],
    ["X", o.twitter],
    ["Email", o.email ?? ""],
    ["Photo", o.photo_url],
    ["Cover", o.cover_url],
  ].filter(([, v]) => Boolean(v && String(v).trim())) as [string, string][];

  const width = rows.reduce((w, [k]) => Math.max(w, k.length), 0);
  const lines = rows.map(([k, v]) => `${`${k}:`.padEnd(width + 2)}${v}`);
  if (o.bio?.trim()) lines.push("", "Bio:", o.bio.trim());
  return lines.join("\n");
}
