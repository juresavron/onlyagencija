/**
 * A titled prose block used by the legal/content pages (terms, privacy).
 * Renders an h3 heading followed by muted body text.
 */
export function ProseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="h3">{title}</h2>
      <p className="mt-2 copy">{children}</p>
    </section>
  );
}
