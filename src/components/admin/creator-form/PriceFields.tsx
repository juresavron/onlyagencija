import { useState } from "react";
import { Field, NumberInput } from "@/components/admin/form-primitives";
import { formatPrice } from "@/lib/format";

/**
 * Subscription price, full price and discount — the linked trio.
 *
 * Extracted from CreatorFormTabs so the managed wizard can use the SAME
 * control instead of its own weaker one. The wizard had two bare text inputs
 * and no discount at all, parsed with `Number(...) || 0`, which meant the
 * operator had to keep price and full price consistent by hand across nineteen
 * countries and a comma-decimal ("9,99") silently published as free.
 *
 * The price the subscriber pays is primary and directly editable; full price
 * and discount are the derived pair. The discount lives in local state, seeded
 * once, and the stored price is recomputed only when the pair is COMMITTED —
 * on full-price blur or an explicit discount change — never per keystroke,
 * which would fight the operator mid-type.
 */
function priceDiscountPct(price: number, priceFull: number | null) {
  return priceFull != null && priceFull > price
    ? Math.round((1 - price / priceFull) * 100)
    : 0;
}

export function PriceFields({
  price,
  priceFull,
  onChange,
}: {
  price: number;
  priceFull: number | null;
  onChange: (patch: { price?: number; priceFull?: number | null }) => void;
}) {
  const [discountPct, setDiscountPct] = useState(() =>
    priceDiscountPct(price, priceFull),
  );

  /** Commit: recompute the stored price from an explicit (full, pct) pair. */
  function applyPair(full: number | null, pct: number) {
    if (full == null || full <= 0) return;
    if (pct <= 0) {
      // A 0% pair is not a discount — it stores price_full = price, which the
      // profile refuses to draw (strike-through needs price_full > price) and
      // the data gate rejects. Three such rows reached production in one
      // afternoon through this exact path. Collapse to "no discount": price
      // becomes the full price and the pair clears. Nothing is lost mid-entry —
      // the Discount field re-derives the full price from `price` when a pct
      // is typed afterwards.
      onChange({ price: full, priceFull: null });
      return;
    }
    onChange({ price: +(full * (1 - pct / 100)).toFixed(2) });
  }

  const savingsPct = priceDiscountPct(price, priceFull);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Price" hint="Amount the subscriber pays.">
          {/* Blur re-syncs only the discount display — never the price. */}
          <div
            onBlur={() => setDiscountPct(priceDiscountPct(price, priceFull))}
          >
            <NumberInput
              suffix="USD/mo"
              step={0.01}
              min={0}
              value={price}
              onChange={(n) => onChange({ price: n })}
            />
          </div>
        </Field>
        <Field label="Full price" hint="Optional, before discount.">
          <div onBlur={() => applyPair(priceFull, discountPct)}>
            <NumberInput
              suffix="USD/mo"
              step={0.01}
              min={0}
              value={priceFull ?? 0}
              onChange={(full) => onChange({ priceFull: full || null })}
            />
          </div>
        </Field>
        <Field label="Discount">
          <NumberInput
            suffix="%"
            min={0}
            max={100}
            value={discountPct}
            onChange={(pct) => {
              const clamped = Math.max(0, Math.min(100, Math.round(pct)));
              setDiscountPct(clamped);
              // No full price yet? The current price becomes the full price.
              const full = priceFull ?? price;
              if (full > 0) {
                if (clamped === 0) {
                  // Typing 0 means "no discount" — collapse the pair instead
                  // of materialising priceFull = price (see applyPair).
                  applyPair(full, 0);
                  return;
                }
                onChange({ priceFull: full });
                applyPair(full, clamped);
              }
            }}
          />
        </Field>
      </div>
      {priceFull != null && priceFull > 0 && (
        <div className="caption mt-3">
          Subscriber pays{" "}
          <span className="stat font-semibold text-foreground">
            {formatPrice(price)}/mo
          </span>
          {savingsPct > 0 && <> (save {savingsPct}%)</>}
        </div>
      )}
    </>
  );
}
