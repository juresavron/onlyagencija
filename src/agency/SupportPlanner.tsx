import { useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { SectionHeader } from "@/components/Section";
import { services } from "./content";
import {
  creatorStages,
  selectedSupport,
  supportPlanHref,
} from "./support-plan";

export default function SupportPlanner() {
  const [stage, setStage] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const plan = selectedSupport(selected);
  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  }
  return (
    <div id="support-plan">
      <SectionHeader
        eyebrow="Find your fit"
        title="What would make your next chapter easier?"
        subtitle="Choose the support you’re looking for. Start with a clear brief, then agree on a scope that fits."
      />
      <div className="mx-auto grid min-w-0 max-w-5xl gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <label htmlFor="support-stage" className="field-label">
            Where are you now?
          </label>
          <select
            id="support-stage"
            className="select min-w-0 max-w-full"
            value={stage}
            onChange={(event) => setStage(event.target.value)}
          >
            <option value="">Choose your stage</option>
            {creatorStages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <fieldset className="mt-8">
            <legend className="field-label">
              What would you like help with?
            </legend>
            <p className="caption mb-2">Select one or more areas.</p>
            <div className="divide-y divide-border">
              {services.map((service) => {
                const active = selected.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(service.id)}
                    className={`flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium transition-colors hover:text-foreground ${active ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    <span>{service.title}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >
                      {active ? (
                        <Check className="h-4 w-4" aria-hidden />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
        <div className="card-base flex min-w-0 flex-col bg-[var(--primary-soft)] p-6 sm:p-8">
          <p className="eyebrow text-primary">Your starting point</p>
          <h3 className="h3 mt-3">A plan around your priorities.</h3>
          <p className="caption mt-3" role="status" aria-live="polite">
            {plan.length
              ? `${plan.length} support ${plan.length === 1 ? "area" : "areas"} selected.`
              : "Choose the areas you want to explore."}
          </p>
          {plan.length ? (
            <ul className="my-6 space-y-5">
              {plan.map((service) => (
                <li key={service.id}>
                  <h4 className="text-sm font-semibold text-foreground">
                    {service.title}
                  </h4>
                  <p className="copy mt-1">{service.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="copy my-6">
              You don’t need every service to start a conversation. Tell us
              where support would make the biggest difference.
            </p>
          )}
          <div className="mt-auto">
            <a
              href={supportPlanHref(selected, stage)}
              className="btn btn-primary btn-lg w-full"
            >
              Discuss this support plan
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
            </a>
            <p className="caption mt-4">
              Your selection becomes an editable application brief. Scope and
              fees are agreed before work begins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
