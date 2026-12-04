import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Section } from "@/components/Section";
import { useT, useTenant } from "@/hooks/useTenant";

/** Homepage call-to-action: "Add your profile" panel. */
export function HomeCta() {
  const t = useT();
  const tenant = useTenant();
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <div className="card-base relative isolate overflow-hidden p-8 text-center shadow-[var(--shadow-1)] md:p-12">
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(480px 280px at 50% 0%, var(--primary-soft), transparent 70%)",
            }}
            aria-hidden
          />
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
            <Plus className="h-6 w-6 text-primary" />
          </div>
          <h2 className="h2 text-balance">{t("home.cta.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            {t("home.cta.text", { site: tenant.name })}
          </p>
          <div className="mx-auto mt-8 flex w-full max-w-sm flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
            <Link
              to="/add-profile"
              className="btn btn-primary btn-lg justify-center"
            >
              <Plus className="h-4 w-4" /> {t("home.cta.submit")}
            </Link>
            <Link to="/faq" className="btn btn-secondary btn-lg justify-center">
              {t("home.cta.readFaq")}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
