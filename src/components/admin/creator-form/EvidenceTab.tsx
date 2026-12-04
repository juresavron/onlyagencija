import type { CreatorRow } from "@/lib/admin/creators";
import {
  CREATOR_EVIDENCE_FACTS,
  officialCreatorSources,
  type CreatorEvidenceFact,
} from "@/lib/creator-evidence";
import { Field, Group, SwitchRow, inputCls } from "../form-primitives";

type Entry = {
  sourceUrl?: string;
  checkedAt?: string;
  countryBasis?: string;
  countryCode?: string;
};
type Setter = <K extends keyof CreatorRow>(
  key: K,
  value: CreatorRow[K],
) => void;

const COPY: Record<CreatorEvidenceFact, { title: string; hint: string }> = {
  identity: {
    title: "Official account reviewed",
    hint: "Confirms this listing's identity against a saved official profile. It does not verify prices, location or reply speed.",
  },
  location: {
    title: "Country or location checked",
    hint: "Record what the source actually supports. Appearing on a country site does not establish nationality or residency.",
  },
  price: {
    title: "Subscription price checked",
    hint: "Review the current listed price and any full-price amount on the official account.",
  },
  freeTrial: {
    title: "Trial terms checked",
    hint: "Review the current trial terms separately from the subscription price.",
  },
  responseTime: {
    title: "Response time supported",
    hint: "Only record a reply-time claim when the selected official source explicitly supports it. Otherwise leave it unknown.",
  },
};

function localDateTime(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
}

export function EvidenceTab({
  f,
  set,
  canRecord = true,
}: {
  f: CreatorRow;
  set: Setter;
  canRecord?: boolean;
}) {
  const sources = officialCreatorSources(f);
  const ledger = (
    f.fact_evidence &&
    typeof f.fact_evidence === "object" &&
    !Array.isArray(f.fact_evidence)
      ? f.fact_evidence
      : {}
  ) as Partial<Record<CreatorEvidenceFact, Entry>>;
  const update = (fact: CreatorEvidenceFact, entry?: Entry) => {
    const next = { ...ledger };
    if (entry) next[fact] = entry;
    else delete next[fact];
    set("fact_evidence", next as CreatorRow["fact_evidence"]);
  };
  return (
    <div className="space-y-6">
      <p className="rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        Save profile-detail edits before recording new checks. Each check needs
        its own source and the time you actually reviewed it. Changing the
        relevant details clears that check. Existing verification flags do not
        create evidence.
      </p>
      {!canRecord && (
        <p role="status" className="text-sm text-muted-foreground">
          Save the profile details, then reopen Fact checks to record a review
          of the saved information.
        </p>
      )}
      {sources.length === 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          Add and save the creator's official profile link before recording
          checks.
        </p>
      )}
      {CREATOR_EVIDENCE_FACTS.map((fact) => {
        const entry = ledger[fact];
        const copy = COPY[fact];
        return (
          <Group key={fact} title={copy.title} hint={copy.hint}>
            <div className="overflow-hidden rounded-lg border border-border">
              <SwitchRow
                label="Record a source check"
                disabled={!entry && (!canRecord || sources.length === 0)}
                checked={!!entry}
                onChange={(on) =>
                  update(
                    fact,
                    on
                      ? {
                          sourceUrl: "",
                          checkedAt: "",
                          ...(fact === "location"
                            ? { countryBasis: "unknown" }
                            : {}),
                        }
                      : undefined,
                  )
                }
                last
              />
            </div>
            {entry && (
              <fieldset
                disabled={!canRecord}
                className="mt-4 grid gap-4 disabled:opacity-60"
              >
                <Field label="Official source" required>
                  <select
                    className="select"
                    value={entry.sourceUrl ?? ""}
                    onChange={(event) =>
                      update(fact, { ...entry, sourceUrl: event.target.value })
                    }
                  >
                    <option value="">Choose a saved official profile</option>
                    {sources.map((source) => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  label="Actually checked at"
                  required
                  hint="Use the time the source was reviewed. Future dates are rejected."
                >
                  <input
                    className={inputCls}
                    type="datetime-local"
                    value={localDateTime(entry.checkedAt)}
                    onChange={(event) => {
                      const date = event.target.value
                        ? new Date(event.target.value)
                        : null;
                      update(fact, {
                        ...entry,
                        checkedAt:
                          date && Number.isFinite(date.getTime())
                            ? date.toISOString()
                            : "",
                      });
                    }}
                  />
                </Field>
                {fact === "location" && (
                  <>
                    <Field label="Country basis" required>
                      <select
                        className="select"
                        value={entry.countryBasis ?? "unknown"}
                        onChange={(event) =>
                          update(fact, {
                            ...entry,
                            countryBasis: event.target.value,
                          })
                        }
                      >
                        <option value="unknown">
                          Unknown — no local claim
                        </option>
                        <option value="nationality">
                          Source states nationality
                        </option>
                        <option value="residency">
                          Source states residency
                        </option>
                        <option value="international">
                          International listing
                        </option>
                      </select>
                    </Field>
                    <Field
                      label="Country code"
                      hint="Two-letter ISO code supported by the source, such as HR or PT. Optional for an international listing."
                    >
                      <input
                        className={inputCls}
                        maxLength={2}
                        value={entry.countryCode ?? ""}
                        onChange={(event) =>
                          update(fact, {
                            ...entry,
                            countryCode: event.target.value.toUpperCase(),
                          })
                        }
                        placeholder="HR"
                      />
                    </Field>
                  </>
                )}
              </fieldset>
            )}
          </Group>
        );
      })}
    </div>
  );
}
