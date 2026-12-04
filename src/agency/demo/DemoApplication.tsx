import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { agencyMarkets } from "../markets";
import { services } from "../content";
import DemoFrame from "./DemoFrame";

export default function DemoApplication() {
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<"details" | "review" | "complete">(
    "details",
  );
  const [values, setValues] = useState({
    name: "",
    email: "",
    market: "",
    message: "",
  });
  const [selected, setSelected] = useState<string[]>([]);
  const [understood, setUnderstood] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    if (step !== "details") heading.current?.focus();
  }, [step]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "details") setStep("review");
    else if (understood) setStep("complete");
  }
  return (
    <DemoFrame application>
      <div className="demo-container demo-application-layout">
        <aside className="demo-application-intro">
          <p className="eyebrow">A conversation before a commitment</p>
          <h1 className="h1">
            Find the right
            <br />
            kind of support.
          </h1>
          <p className="copy">
            Start with where you are and what you want help with. Review
            everything before you send.
          </p>
          <ol>
            <li>
              <span>01</span>
              <div>
                <strong>Share your starting point</strong>
                <p>Name, email, market and the work you need.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Review the details</strong>
                <p>Check your answers and make changes.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Start a conversation</strong>
                <p>
                  The final service would review fit before proposing a scope.
                </p>
              </div>
            </li>
          </ol>
          <div className="demo-application-privacy">
            <ShieldCheck size={19} aria-hidden />
            <p>
              This is an interactive design preview. Use sample details. Nothing
              is sent to the agency or saved in a database.
            </p>
          </div>
        </aside>
        <section
          className="demo-application-card"
          aria-labelledby="demo-application-title"
        >
          {step !== "complete" && (
            <ol
              className="demo-application-progress"
              aria-label="Application steps"
            >
              <li aria-current={step === "details" ? "step" : undefined}>
                <span>
                  {step === "review" ? <Check size={13} aria-hidden /> : "1"}
                </span>
                Your details
              </li>
              <li aria-current={step === "review" ? "step" : undefined}>
                <span>2</span>Review
              </li>
            </ol>
          )}
          <h2
            className="h2"
            tabIndex={-1}
            ref={heading}
            id="demo-application-title"
          >
            {step === "details"
              ? "Tell us a little about you."
              : step === "review"
                ? "Everything look right?"
                : "Preview complete."}
          </h2>
          {step === "complete" ? (
            <div className="demo-application-complete">
              <CheckCircle2 size={42} aria-hidden />
              <p className="lead">No application was sent.</p>
              <p className="copy">
                This demonstrates the confirmation step. No reference number,
                follow-up or management agreement has been created.
              </p>
              <a href="/demo" className="btn btn-primary">
                Back to the website concept <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          ) : !ready ? (
            <p className="copy">Loading the interactive preview…</p>
          ) : (
            <form onSubmit={submit}>
              {step === "details" ? (
                <>
                  <p className="copy demo-form-lead">
                    A few essentials to start. Your goals and profile details
                    can come later.
                  </p>
                  <label className="demo-field">
                    Name or creator name <span aria-hidden>*</span>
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
                      placeholder="e.g. Sample Creator"
                    />
                  </label>
                  <label className="demo-field">
                    Email address <span aria-hidden>*</span>
                    <input
                      className="input"
                      type="email"
                      autoComplete="off"
                      required
                      maxLength={254}
                      value={values.email}
                      onChange={(event) =>
                        setValues({ ...values, email: event.target.value })
                      }
                      placeholder="e.g. creator@example.com"
                    />
                    <small>Use a sample address for this preview.</small>
                  </label>
                  <label className="demo-field">
                    Your market <span aria-hidden>*</span>
                    <select
                      className="select"
                      required
                      value={values.market}
                      onChange={(event) =>
                        setValues({ ...values, market: event.target.value })
                      }
                    >
                      <option value="">Choose a market</option>
                      {agencyMarkets.map((market) => (
                        <option key={market.id} value={market.id}>
                          {market.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <fieldset className="demo-form-services">
                    <legend>
                      What would you like help with? <span>Optional</span>
                    </legend>
                    {services.map((service) => (
                      <label key={service.id}>
                        <input
                          type="checkbox"
                          checked={selected.includes(service.id)}
                          onChange={() =>
                            setSelected(
                              selected.includes(service.id)
                                ? selected.filter((id) => id !== service.id)
                                : [...selected, service.id],
                            )
                          }
                        />
                        <span>{service.title}</span>
                      </label>
                    ))}
                  </fieldset>
                  <label className="demo-field">
                    Anything you’d like us to know? <span>Optional</span>
                    <textarea
                      className="textarea"
                      rows={3}
                      maxLength={2000}
                      value={values.message}
                      onChange={(event) =>
                        setValues({ ...values, message: event.target.value })
                      }
                      placeholder="Your goals, your starting point, or a question."
                    />
                  </label>
                  <button
                    type="submit"
                    className="btn btn-primary demo-form-submit"
                  >
                    Review your details <ArrowRight size={16} aria-hidden />
                  </button>
                  <p className="caption demo-form-caption">
                    Demo only · nothing is sent when you continue
                  </p>
                </>
              ) : (
                <>
                  <p className="copy demo-form-lead">
                    You can go back and change any answer.
                  </p>
                  <dl className="demo-review-details">
                    {[
                      ["Name", values.name],
                      ["Email", values.email],
                      [
                        "Market",
                        agencyMarkets.find((m) => m.id === values.market)
                          ?.label,
                      ],
                      [
                        "Support",
                        selected
                          .map((id) => services.find((s) => s.id === id)?.title)
                          .join(", ") || "To discuss",
                      ],
                      ["Your note", values.message || "No note added"],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className="demo-text-link"
                    onClick={() => setStep("details")}
                  >
                    <ArrowLeft size={15} aria-hidden /> Edit your details
                  </button>
                  <label className="demo-preview-confirmation">
                    <input
                      type="checkbox"
                      required
                      checked={understood}
                      onChange={(event) => setUnderstood(event.target.checked)}
                    />
                    <span>
                      I understand this is a design preview and no application
                      will be sent.
                    </span>
                  </label>
                  <button
                    type="submit"
                    className="btn btn-primary demo-form-submit"
                  >
                    Preview the confirmation{" "}
                    <ArrowRight size={16} aria-hidden />
                  </button>
                </>
              )}
            </form>
          )}
        </section>
      </div>
    </DemoFrame>
  );
}
