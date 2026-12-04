import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "@/agency/AgencyFrame";

export const Route = createFileRoute("/terms")({
  component: Terms,
  head: () => ({
    meta: [{ title: "Website and application terms — Onlytop Agency" }],
  }),
});

function Terms() {
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Website terms" }]}
          eyebrow="Website and applications"
          title="What an application means"
          lead="An application requests a review. A management agreement is a separate decision."
        />
        <div className="space-y-7">
          <section>
            <h2 className="h3">Applications and directory listings</h2>
            <p className="copy mt-3">
              Sending an application does not confirm acceptance, create a
              public directory listing or start a management agreement. Share
              only information and photos you are entitled to provide. Directory
              consideration and agency support are distinct requests.
            </p>
          </section>
          <section>
            <h2 className="h3">Planning services and execution</h2>
            <p className="copy mt-3">
              Service pages describe areas of planning work and example outputs.
              The exact deliverables, responsibilities, timing, account access,
              fees, payment terms and any commission belong in a written
              agreement before work begins. Production, editing, publishing and
              inbox management are included only when explicitly listed in that
              scope.
            </p>
          </section>
          <section>
            <h2 className="h3">Examples, photographs and results</h2>
            <p className="copy mt-3">
              Labeled illustrative scopes show a possible working structure;
              they are not client work or evidence of results. Editorial
              photographs do not identify agency clients, staff or endorsements.
              No particular income or audience result is guaranteed.
            </p>
          </section>
          <section>
            <h2 className="h3">Your application information</h2>
            <p className="copy mt-3">
              Read{" "}
              <a
                className="font-medium text-foreground underline underline-offset-4"
                href="/privacy"
              >
                Application privacy
              </a>{" "}
              for the use of submitted details, optional photos and browser
              drafts. Onlytop Agency is the operator. A monitored privacy
              contact, retention terms, a deletion request route and final
              public terms remain required before public applications open.
            </p>
          </section>
        </div>
        <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
          Opened these terms in a new tab? Close this tab to return to the page
          you were reading.
        </p>
      </div>
    </AgencyFrame>
  );
}
