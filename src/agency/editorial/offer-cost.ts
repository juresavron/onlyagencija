/** Parse money as cents and the rate as basis points. All calculations stay
 * in-memory. Cap the range so the largest intermediate is a safe integer. */
export function compareFees(values: string[]) {
  if (
    values.length !== 5 ||
    values.some((v) => !/^\d{1,8}(?:[.,]\d{1,2})?$/.test(v.trim()))
  )
    return;
  const [gross, deductions, rate, fixed, extras] = values.map((v) =>
    Math.round(Number(v.replace(",", ".")) * 100),
  );
  if (deductions > gross || rate > 10000) return;
  const payout = gross - deductions;
  return [
    fixed,
    Math.round((gross * rate) / 10000),
    Math.round((payout * rate) / 10000),
  ].map((fee) => ({
    fee: fee / 100,
    total: (fee + extras) / 100,
    remaining: (payout - fee - extras) / 100,
  }));
}
