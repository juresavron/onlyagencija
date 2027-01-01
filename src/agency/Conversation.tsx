import { useRef, useState, type FormEvent } from "react";
import { useApplicationI18n } from "./application-i18n";
import { conversationCopy } from "./conversation-copy";

export default function Conversation() {
  const { agencyCatalog, t } = useApplicationI18n();
  const market = agencyCatalog?.marketId;
  const copy = conversationCopy(market);
  const [open, setOpen] = useState(false);
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const query = market ? "?market=" + encodeURIComponent(market) : "";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || reference) return;
    const data = new FormData(event.currentTarget);
    busy.current = true;
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: "conversation",
          email: data.get("email"),
          adult: data.has("adult"),
          consent: data.has("consent"),
          market: market ?? "global",
        }),
        referrerPolicy: "no-referrer",
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout(25000),
      });
      const result = await response.json();
      if (
        response.status !== 201 ||
        typeof result.reference !== "string" ||
        !/^OA-[0-9a-f-]{36}$/i.test(result.reference)
      )
        throw Error();
      setReference(result.reference);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  return (
    <section
      id="conversation"
      aria-labelledby="conversation-title"
      className="card-base mb-6 p-5 sm:p-6 scroll-mt-24"
    >
      <h2 className="h3" id="conversation-title">
        {copy.title}
      </h2>
      <p className="copy mt-2">{copy.terms}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 items-center">
        {!reference && (
          <button
            className="btn btn-secondary"
            type="button"
            disabled={pending}
            aria-controls="contact-fields"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? (agencyCatalog?.nav.back ?? "Back") : copy.send}
          </button>
        )}
        <a
          className="min-h-11 inline-flex items-center text-sm underline"
          target="_blank"
          rel="noopener noreferrer"
          href={"/privacy" + query + (market ? "&" : "?") + "view=tab"}
        >
          {t("privacyNav")}
        </a>
        <a
          className="min-h-11 inline-flex items-center text-sm underline"
          href={"/application/withdraw" + query}
        >
          {copy.remove}
        </a>
      </div>
      <div id="contact-fields" aria-live="polite">
        {reference ? (
          <p role="status" className="mt-4 font-semibold">
            {copy.saved}{" "}
            <code className="break-all select-all">{reference}</code>
          </p>
        ) : (
          open && (
            <form
              method="post"
              action="/api/applications"
              onSubmit={submit}
              className="grid gap-3 mt-4"
              aria-label={copy.title}
            >
              <label className="field-label">
                {t("emailLabel")}
                <input
                  type="email"
                  name="email"
                  className="input mt-2"
                  maxLength={254}
                  required
                  autoComplete="email"
                  readOnly={pending}
                />
              </label>
              {[
                ["adult", copy.adult],
                ["consent", copy.consent],
              ].map(([name, label]) => (
                <label
                  key={name}
                  className="flex items-center gap-3 min-h-11 text-sm"
                >
                  <input
                    name={name}
                    type="checkbox"
                    className="size-5 shrink-0"
                    disabled={pending}
                    required
                  />
                  {label}
                </label>
              ))}
              {failed && (
                <p role="alert" className="field-error">
                  {copy.failed}
                </p>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={pending}
              >
                {pending ? "…" : copy.send}
              </button>
            </form>
          )
        )}
      </div>
      <p className="caption mt-4 border-t border-border pt-3">{copy.full}</p>
    </section>
  );
}
