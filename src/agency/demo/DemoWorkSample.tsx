import { useState } from "react";
import { ArrowUpRight, Check, FileText } from "lucide-react";

const views = ["Weekly plan", "Shoot brief", "Approval"];

export default function DemoWorkSample() {
  const [view, setView] = useState(0);
  return (
    <section
      className="demo-section demo-work"
      aria-labelledby="demo-work-title"
    >
      <div className="demo-container demo-work-grid">
        <div>
          <p className="eyebrow">Inspect the work · illustrative example</p>
          <h2 className="h2" id="demo-work-title">
            See what you actually get.
          </h2>
          <p className="copy">
            A plan, a shoot brief and a clear approval step. Open each sample.
          </p>
          <div
            className="demo-work-controls"
            role="group"
            aria-label="Sample deliverable"
          >
            {views.map((label, index) => (
              <button
                key={label}
                id={`demo-work-control-${index}`}
                aria-pressed={view === index}
                aria-controls="demo-work-preview"
                onClick={() => setView(index)}
              >
                <span className="demo-work-number" aria-hidden>
                  0{index + 1}
                </span>
                <span className="demo-work-label">{label}</span>
                <ArrowUpRight size={16} aria-hidden />
              </button>
            ))}
          </div>
        </div>
        <div className="demo-work-surface">
          <div
            className="demo-work-document"
            id="demo-work-preview"
            role="region"
            aria-labelledby={`demo-work-control-${view}`}
          >
            <div className="demo-document-top">
              <span>
                <FileText size={16} aria-hidden /> Onlytop / Content studio
              </span>
              <span>Sample document</span>
            </div>
            {view === 0 && (
              <>
                <p className="demo-document-label">Your week, at a glance</p>
                <h3 className="h3">
                  A little structure.
                  <br />
                  More room to create.
                </h3>
                <ol className="demo-calendar">
                  {[
                    ["MON", "Behind the scenes", "Draft", "Content lead"],
                    ["WED", "Questions, answered", "Creator review", "Creator"],
                    ["FRI", "The weekly roundup", "Planned", "Content lead"],
                  ].map(([day, title, status, owner]) => (
                    <li key={day}>
                      <span className="demo-calendar-day">{day}</span>
                      <div>
                        <strong>{title}</strong>
                        <span>Owner: {owner}</span>
                      </div>
                      <span className="demo-document-status">{status}</span>
                    </li>
                  ))}
                </ol>
                <p className="demo-document-foot">
                  <Check size={14} aria-hidden /> Creator approval before
                  publishing
                </p>
              </>
            )}
            {view === 1 && (
              <>
                <p className="demo-document-label">Creative direction / 01</p>
                <h3 className="h3">A day in your world.</h3>
                <dl className="demo-brief">
                  <div>
                    <dt>Format</dt>
                    <dd>Three short behind-the-scenes clips.</dd>
                  </div>
                  <div>
                    <dt>Shot list</dt>
                    <dd>Opening moment → one detail → personal sign-off.</dd>
                  </div>
                  <div>
                    <dt>Before the shoot</dt>
                    <dd>
                      Agree wardrobe, topics and framing with the creator.
                    </dd>
                  </div>
                  <div>
                    <dt>Next step</dt>
                    <dd>Creator reviews the draft and requests changes.</dd>
                  </div>
                </dl>
              </>
            )}
            {view === 2 && (
              <>
                <p className="demo-document-label">Publishing / final check</p>
                <h3 className="h3">Your approval comes first.</h3>
                <ul className="demo-approval-list">
                  {[
                    "Content matches the agreed brief",
                    "Caption, tone and audience checked",
                    "Creator has approved the final version",
                    "Publishing time confirmed",
                  ].map((item) => (
                    <li key={item}>
                      <span aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="demo-document-foot">
                  Example checklist · no real content or approvals
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
