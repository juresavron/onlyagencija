import { useMemo } from "react";
import { MultiSelect, TaxonomyEmptyHint } from "@/components/MultiSelect";
import { useCategoriesForSite, useLanguages } from "@/lib/useTaxonomies";

export function TaxonomyPickers({
  siteId,
  categories,
  languages,
  onChange,
}: {
  /** Creator's site — categories are per-site (null until one is picked). */
  siteId: string | null;
  categories: string[];
  languages: string[];
  onChange: (patch: { categories?: string[]; languages?: string[] }) => void;
}) {
  const catsQ = useCategoriesForSite(siteId);
  const langsQ = useLanguages();

  const catOpts = useMemo(() => {
    const opts = (catsQ.data ?? []).map((t) => ({
      value: t.label,
      label: t.label,
    }));
    categories.forEach((v) => {
      if (!opts.find((o) => o.value === v))
        opts.push({ value: v, label: `${v} (custom)` });
    });
    return opts;
  }, [catsQ.data, categories]);

  const langOpts = useMemo(() => {
    const opts = (langsQ.data ?? []).map((l) => ({
      value: l.code,
      label: `${l.code} — ${l.label}`,
    }));
    languages.forEach((v) => {
      if (!opts.find((o) => o.value === v))
        opts.push({ value: v, label: `${v} (custom)` });
    });
    return opts;
  }, [langsQ.data, languages]);

  return (
    <div className="space-y-3">
      <MultiSelect
        label="Categories"
        values={categories}
        options={catOpts}
        onChange={(v) => onChange({ categories: v })}
        loading={catsQ.isLoading}
        emptyHint={<TaxonomyEmptyHint to="/admin/taxonomies" />}
      />
      <MultiSelect
        label="Languages"
        values={languages}
        options={langOpts}
        onChange={(v) => onChange({ languages: v })}
        loading={langsQ.isLoading}
        emptyHint={<TaxonomyEmptyHint to="/admin/taxonomies" />}
      />
    </div>
  );
}
