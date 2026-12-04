import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  width?: "narrow" | "content" | "wide";
  className?: string;
};

const MAX_WIDTHS: Record<NonNullable<Props["width"]>, string> = {
  narrow: "max-w-3xl",
  content: "max-w-6xl",
  wide: "max-w-7xl",
};

export function PageShell({
  children,
  width = "content",
  className = "",
}: Props) {
  const max = MAX_WIDTHS[width];
  return (
    <main
      id="main"
      className={`section-sm mx-auto ${max} px-4 sm:px-6 ${className}`}
    >
      {children}
    </main>
  );
}
