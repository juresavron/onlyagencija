import { ArrowRight, Check } from "lucide-react";
import "./scope-sample.css";

const contentPlan = [
  { role: "Introduce", idea: "Share the story behind your content." },
  { role: "Explore", idea: "Answer one question your audience asks." },
  { role: "Invite", idea: "Explain what subscribers can expect." },
];

/** An authored teaching sample, deliberately separate from client work. */
export default function ScopeSample() {
  return (
    <article
      className="agency-scope-sample card-base"
      aria-labelledby="scope-sample-title"
    >
      <header className="agency-scope-header">
        <span className="eyebrow text-primary">
          Onlytop Agency / Working brief
        </span>
        <span className="agency-scope-example caption">
          Illustrative example
        </span>
      </header>
      <div className="agency-scope-intro">
        <p className="microlabel">Content planning · Sample scope</p>
        <h3 className="h3 mt-2" id="scope-sample-title">
          One session. Three content ideas.
        </h3>
      </div>
      <div className="agency-scope-boundary">
        <span className="eyebrow">A boundary becomes a rule</span>
        <p className="copy">
          <strong>Keep personal locations private.</strong> Exclude location
          details from every planned post.
        </p>
      </div>
      <ol className="agency-scope-plan" aria-label="Example content plan">
        {contentPlan.map((item, index) => (
          <li key={item.role}>
            <span className="agency-scope-index" aria-hidden>
              0{index + 1}
            </span>
            <span>
              <strong>{item.role}</strong>
              <span>{item.idea}</span>
            </span>
          </li>
        ))}
      </ol>
      <div
        className="agency-scope-approval"
        aria-label="Example approval workflow"
      >
        <span>Proposed brief</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        <span className="agency-scope-approval-final">
          <Check className="h-3.5 w-3.5" aria-hidden /> Creator approval
        </span>
      </div>
      <p className="caption agency-scope-footer">
        Example covers planning only. Creating, editing and publishing need
        their own agreed responsibilities.
      </p>
    </article>
  );
}
