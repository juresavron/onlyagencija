import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { categorySlug } from "@/lib/category-slug";

/**
 * Category tag chips on the creator profile. Rendered in the mobile identity
 * block and the sm+ row — the layout/margin classes come from `className`.
 * Chips link to the category landing pages (they were dead <span>s — the
 * profile is where category intent is strongest, and the links feed the
 * /category/$cat pages' internal-link graph). A label whose slug folds to
 * nothing (non-Latin script) falls back to a plain span.
 */
export function CategoryChips({
  categories,
  extra,
  className,
}: {
  categories: string[];
  extra: number;
  className?: string;
}) {
  return (
    <div className={cn("flex-wrap items-center gap-1.5", className)}>
      {categories.map((c) => {
        const slug = categorySlug(c);
        return slug ? (
          <Link
            key={c}
            to="/category/$cat"
            params={{ cat: slug }}
            className="tag transition-colors duration-[var(--dur-fast)] hover:text-foreground"
          >
            {c}
          </Link>
        ) : (
          <span key={c} className="tag">
            {c}
          </span>
        );
      })}
      {extra > 0 && <span className="tag stat">+{extra}</span>}
    </div>
  );
}
