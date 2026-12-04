import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { BlogGuide } from "@/tenants/content/blog";

export function BlogGuideLink({ guide }: { guide: BlogGuide }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: guide.slug }}
      className="card-base card-hover mx-auto mt-8 flex max-w-3xl items-center justify-between gap-4 p-4 font-medium text-foreground"
    >
      {guide.title}
      <ArrowRight
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-primary"
      />
    </Link>
  );
}
