// Tiny client-side CSV helper. Adds UTF-8 BOM so Excel HR opens correctly.

function escapeCell(v: unknown): string {
  if (v === null || v === undefined) return "";
  const s = String(v);
  // Neutralise spreadsheet formula injection: a value starting with = + - @
  // tab or CR can execute as a live formula in Excel/Sheets (BOM makes Excel
  // open it directly). Prefix with an apostrophe and force-quote.
  if (/^[=+\-@\t\r]/.test(s)) return `"'${s.replace(/"/g, '""')}"`;
  if (/[",\n;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function rowsToCsv(
  headers: string[],
  rows: Array<Record<string, unknown>>,
  keys?: string[],
): string {
  const ks = keys ?? headers;
  const headerLine = headers.map(escapeCell).join(",");
  const body = rows
    .map((r) => ks.map((k) => escapeCell(r[k])).join(","))
    .join("\n");
  return `${headerLine}\n${body}`;
}

export function downloadCsv(filename: string, csv: string) {
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
