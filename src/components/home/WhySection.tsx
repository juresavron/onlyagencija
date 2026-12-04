import { Users, ShieldCheck, Sparkles } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { useT, useTenant } from "@/hooks/useTenant";

/** Homepage "why" block: three value-proposition cards. */
export function WhySection({ count }: { count: number }) {
  const t = useT();
  const tenant = useTenant();
  return (
    <Section>
      <SectionHeader
        eyebrow={t("home.why.eyebrow", { site: tenant.name })}
        title={t("home.why.title")}
        subtitle={t("home.why.subtitle", { site: tenant.name })}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Users,
            // "0+ profiles" would advertise emptiness — use the countless
            // variant instead of ever faking the number.
            title:
              count === 0
                ? t("home.why.card1.titleEmpty")
                : t("home.why.card1.title", { count }),
            text: t("home.why.card1.text"),
          },
          {
            icon: ShieldCheck,
            title: t("home.why.card2.title"),
            text: t("home.why.card2.text"),
          },
          {
            icon: Sparkles,
            title: t("home.why.card3.title"),
            text: t("home.why.card3.text"),
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="card-base relative isolate overflow-hidden p-6"
          >
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(320px 200px at 0% 0%, var(--primary-soft), transparent 70%)",
              }}
              aria-hidden
            />
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="h3">{title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
