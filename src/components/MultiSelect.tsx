import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, X, Search } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/hooks/useTenant";

export type MSOption = { value: string; label: string };

type Props = {
  label: string;
  values: string[];
  options: MSOption[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  emptyHint?: React.ReactNode;
  loading?: boolean;
};

export function MultiSelect({
  label,
  values,
  options,
  onChange,
  placeholder,
  emptyHint,
  loading,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const labelByValue = useMemo(() => {
    const m = new Map<string, string>();
    options.forEach((o) => m.set(o.value, o.label));
    return m;
  }, [options]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
  }, [options, query]);

  const toggle = (v: string) => {
    if (values.includes(v)) onChange(values.filter((x) => x !== v));
    else onChange([...values, v]);
  };

  const remove = (v: string) => onChange(values.filter((x) => x !== v));

  return (
    <div ref={ref} className="relative">
      <div className="field-label">{label}</div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="input flex w-full flex-wrap items-center gap-1.5 px-2.5 py-1.5 text-left text-sm hover:border-[var(--border-strong)]"
      >
        {values.length === 0 ? (
          <span className="px-1 text-muted-foreground">
            {placeholder ?? t("shared.multiSelect.placeholder")}
          </span>
        ) : (
          values.map((v) => (
            <span
              key={v}
              className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
            >
              {labelByValue.get(v) ?? v}
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  remove(v);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.stopPropagation();
                    remove(v);
                  }
                }}
                className="-m-0.5 cursor-pointer rounded p-1 hover:bg-primary/20"
                aria-label={t("shared.multiSelect.removeAria", {
                  label: labelByValue.get(v) ?? v,
                })}
              >
                <X className="h-3 w-3" />
              </span>
            </span>
          ))
        )}
        <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-lg border border-border bg-popover shadow-[var(--shadow-2)]">
          <div className="relative border-b border-border">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("shared.multiSelect.searchPlaceholder")}
              className="w-full bg-transparent py-2 pl-8 pr-3 text-sm focus:outline-none"
            />
          </div>
          <div className="max-h-60 overflow-y-auto py-1">
            {loading ? (
              <div className="px-3 py-4 text-center text-xs text-muted-foreground">
                {t("shared.multiSelect.loading")}
              </div>
            ) : options.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-muted-foreground">
                {emptyHint ?? t("shared.multiSelect.noOptions")}
              </div>
            ) : filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-muted-foreground">
                {t("shared.multiSelect.noResults")}
              </div>
            ) : (
              filtered.map((o) => {
                const active = values.includes(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => toggle(o.value)}
                    className="flex min-h-[44px] w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors duration-[var(--dur-fast)] hover:bg-muted"
                  >
                    <span
                      className={
                        active
                          ? "font-medium text-foreground"
                          : "text-foreground/80"
                      }
                    >
                      {o.label}
                    </span>
                    {active && <Check className="h-4 w-4 text-primary" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function TaxonomyEmptyHint({ to }: { to: string }) {
  const t = useT();
  return (
    <span>
      {t("shared.multiSelect.emptyHint")}{" "}
      <Link to={to} className="text-primary underline">
        {t("shared.multiSelect.manageList")}
      </Link>
    </span>
  );
}
