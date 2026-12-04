import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { FormField } from "@/components/FormField";
import DemoFrame from "./DemoFrame";
import { demoContextHref, inferDemoMarket } from "./demo-context";

export default function DemoApplication() {
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<"details" | "review" | "complete">(
    "details",
  );
  const [values, setValues] = useState({
    name: "",
    email: "",
    profile: "",
    message: "",
  });
  const [marketContext, setMarketContext] = useState<string>();
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  const homeHref = demoContextHref(
    "/demo",
    marketContext ? `?market=${marketContext}` : search,
  );
  useEffect(() => {
    setMarketContext(
      inferDemoMarket(search, window.location.hostname, document.referrer)?.id,
    );
    setReady(true);
  }, [search]);
  useEffect(() => {
    if (previousStep.current !== step) {
      heading.current?.focus();
      previousStep.current = step;
    }
  }, [step]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep(step === "details" ? "review" : "complete");
  }
  return (
    <DemoFrame application>
      <div className="demo-container demo-enquiry-page">
        <section
          className="demo-enquiry-card"
          aria-labelledby="demo-application-title"
        >
          <div className="demo-enquiry-heading">
            <p className="eyebrow">Onlytop Agency / Creator enquiries</p>
            <h1
              className="h1"
              id="demo-application-title"
              tabIndex={-1}
              ref={heading}
            >
              {step === "details"
                ? "Let’s talk about you."
                : step === "review"
                  ? "Everything look right?"
                  : "Preview complete."}
            </h1>
            <p className="copy">
              {step === "details"
                ? "A few details to start a conversation. No commitment."
                : step === "review"
                  ? "Check your details before the final step."
                  : "This is how the confirmation will look."}
            </p>
          </div>
          {step !== "complete" && (
            <ol className="demo-enquiry-progress" aria-label="Enquiry steps">
              <li aria-current={step === "details" ? "step" : undefined}>
                <span>
                  {step === "review" ? <Check size={14} aria-hidden /> : "1"}
                </span>
                Your details
              </li>
              <li aria-current={step === "review" ? "step" : undefined}>
                <span>2</span>Review
              </li>
            </ol>
          )}
          {step === "complete" ? (
            <div className="demo-enquiry-complete">
              <CheckCircle2 size={44} aria-hidden />
              <h2 className="h3">No enquiry was sent.</h2>
              <p className="copy">
                This preview keeps your details only while this page is open.
              </p>
              <a href={homeHref} className="btn btn-primary">
                Back to the website <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          ) : !ready ? (
            <p className="copy demo-enquiry-loading">Preparing the preview…</p>
          ) : (
            <form
              onSubmit={submit}
              data-market-context={marketContext}
              className="demo-enquiry-form"
            >
              {step === "details" ? (
                <>
                  <div className="demo-enquiry-name-email">
                    <FormField label="Name or creator name">
                      <input
                        className="input"
                        autoComplete="off"
                        required
                        minLength={2}
                        maxLength={100}
                        value={values.name}
                        onChange={(event) =>
                          setValues({ ...values, name: event.target.value })
                        }
                        placeholder="Your name"
                      />
                    </FormField>
                    <FormField label="Email address">
                      <input
                        className="input"
                        type="email"
                        inputMode="email"
                        autoComplete="off"
                        required
                        maxLength={254}
                        value={values.email}
                        onChange={(event) =>
                          setValues({ ...values, email: event.target.value })
                        }
                        placeholder="you@example.com"
                      />
                    </FormField>
                  </div>
                  <FormField label="Profile link (optional)">
                    <input
                      className="input"
                      type="url"
                      inputMode="url"
                      autoComplete="off"
                      maxLength={500}
                      value={values.profile}
                      onChange={(event) =>
                        setValues({ ...values, profile: event.target.value })
                      }
                      placeholder="https://instagram.com/yourname"
                    />
                  </FormField>
                  <FormField label="What would you like help with? (optional)">
                    <textarea
                      className="textarea"
                      rows={3}
                      maxLength={2000}
                      value={values.message}
                      onChange={(event) =>
                        setValues({ ...values, message: event.target.value })
                      }
                      placeholder="Your goals, a question, or where you’d like more support."
                    />
                  </FormField>
                </>
              ) : (
                <>
                  <dl className="demo-enquiry-review">
                    {[
                      ["Name", values.name],
                      ["Email", values.email],
                      ["Profile", values.profile || "Not added"],
                      ["Your goals", values.message || "To discuss"],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className="demo-text-link demo-enquiry-edit"
                    onClick={() => setStep("details")}
                  >
                    <ArrowLeft size={15} aria-hidden />
                    Edit your details
                  </button>
                </>
              )}
              <div className="demo-enquiry-bottom">
                <p>
                  <ShieldCheck size={17} aria-hidden />
                  <span>
                    Design preview. Use sample details. Nothing is sent.
                  </span>
                </p>
                <button type="submit" className="btn btn-primary btn-lg">
                  {step === "details"
                    ? "Review your enquiry"
                    : "Preview confirmation"}
                  <ArrowRight size={17} aria-hidden />
                </button>
              </div>
            </form>
          )}
        </section>
        <p className="demo-enquiry-footnote">
          Your accounts. Your boundaries. Your decision.
        </p>
      </div>
    </DemoFrame>
  );
}
