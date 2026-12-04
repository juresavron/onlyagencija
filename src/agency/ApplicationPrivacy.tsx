import { useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import { services } from "./content";
import { getMarket } from "./markets";
import { creatorStages } from "./support-plan";

function applicationReturn(requested: string | null) {
  if (!requested) return null;
  try {
    const url = new URL(requested, "https://onlyagencija.invalid");
    if (
      url.origin !== "https://onlyagencija.invalid" ||
      url.pathname !== "/apply"
    ) {
      return null;
    }
    const query = new URLSearchParams();
    const market = url.searchParams.get("market");
    const service = url.searchParams.get("service");
    const stage = url.searchParams.get("stage");
    if (market && getMarket(market)) query.set("market", market);
    if (service && services.some((item) => item.id === service)) {
      query.set("service", service);
    }
    const selected = [
      ...new Set((url.searchParams.get("services") ?? "").split(",")),
    ].filter((id) => services.some((item) => item.id === id));
    if (selected.length) query.set("services", selected.join(","));
    if (stage && creatorStages.some((item) => item.id === stage))
      query.set("stage", stage);
    if (url.searchParams.get("intent") === "directory")
      query.set("intent", "directory");
    return query.size ? `/apply?${query}` : "/apply";
  } catch {
    return null;
  }
}

export default function ApplicationPrivacy() {
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const params = new URLSearchParams(search);
  const openedInTab = params.get("view") === "tab";
  const returnTo = applicationReturn(params.get("returnTo"));

  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Application privacy" },
          ]}
          eyebrow="Your application"
          title="How we use your application"
          lead="What is collected, what stays in a browser draft and what is saved when you send."
        />
        {openedInTab && (
          <div
            className="mb-7 rounded-xl border border-border bg-muted/30 p-4"
            role="note"
          >
            <h2 className="text-sm font-semibold">
              Return to your original application tab
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Close this tab to continue in the tab where you opened this
              notice. Opening another application here would start a separate
              tab, without the original tab’s draft or selected photos.
            </p>
          </div>
        )}
        <div className="space-y-7">
          <section aria-labelledby="privacy-details">
            <h2 className="h3" id="privacy-details">
              What you choose to share
            </h2>
            <p className="copy mt-3">
              The application requires your name, email address and market. Your
              goals, a social or subscription profile link and portfolio photos
              are optional. A saved application also records your consent,
              submission time and reference number.
            </p>
            <p className="copy mt-3">
              Do not send passwords, identity documents or payment details. Only
              attach photos you are entitled to share and comfortable providing
              for application review.
            </p>
          </section>
          <section aria-labelledby="privacy-use">
            <h2 className="h3" id="privacy-use">
              Application review and follow-up
            </h2>
            <p className="copy mt-3">
              Onlytop Agency operates this application and uses the submitted
              information to review your request and understand the work you
              want help with. Any follow-up about the request uses the email
              address you provide. A saved reference confirms receipt; it does
              not mean you have been accepted.
            </p>
          </section>
          <section aria-labelledby="privacy-publication">
            <h2 className="h3" id="privacy-publication">
              Your application is not a public profile
            </h2>
            <p className="copy mt-3">
              Submitted details and photos are held for internal review. They
              are not published in the creator directory. Applying does not
              create a listing or start a management agreement.
            </p>
          </section>
          <section aria-labelledby="privacy-draft">
            <h2 className="h3" id="privacy-draft">
              Unsent answers in your browser tab
            </h2>
            <p className="copy mt-3">
              Written answers can be restored in the same browser tab for up to
              two hours. That browser draft excludes consent and photo files.
              Use Clear draft to remove the saved answers; a confirmed
              submission also clears them. Photos need to be selected again
              after a reload or after leaving the page.
            </p>
          </section>
          <section
            aria-labelledby="privacy-launch"
            className="border-l-2 border-[var(--agency-pink)] pl-5"
          >
            <h2 className="h3" id="privacy-launch">
              Information still required before public launch
            </h2>
            <p className="copy mt-3">
              A monitored privacy contact, application retention terms and a
              route for deletion requests have not yet been published. Those
              details, including who reviews the information, must be supplied
              before public applications open. This notice describes the current
              application flow.
            </p>
          </section>
        </div>
        <div className="mt-8 border-t border-border pt-5">
          {openedInTab ? (
            <p className="text-sm text-muted-foreground">
              Close this tab to return to your original application.
            </p>
          ) : returnTo ? (
            <a href={returnTo} className="btn btn-primary">
              Return to your application
            </a>
          ) : (
            <p className="text-sm text-muted-foreground">
              If you opened this notice in a new tab, close it to return to the
              previous page. You can also{" "}
              <a
                href="/services"
                className="font-medium text-foreground underline underline-offset-4"
              >
                view the services
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </AgencyFrame>
  );
}
