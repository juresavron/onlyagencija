// TODO(legal): Machine-drafted — legal review required before launch
// (DMCA / UK copyright takedown wording). Not legal advice in its current
// form.
import { Link } from "@tanstack/react-router";

/** Scotland — DMCA / content-report body (English, en-GB). */
export function DmcaBodySct() {
  return (
    <>
      <p className="text-muted-foreground">
        ScotlandFans is a directory: we don&apos;t host adult content, and every
        image and description on the site points back to publicly available
        material. If a listing shows your profile and you want it taken down, or
        you believe something here infringes your copyright, send us a report
        through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        page and include the following:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>The URL of the listing on ScotlandFans</li>
        <li>
          The grounds for your report (profile owner, copyright holder, other)
        </li>
        <li>
          Evidence of ownership or identity, where that applies to your request
        </li>
        <li>An email address we can reply to</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        We respond to every report, and confirmed removal requests are actioned
        within 48 hours.
      </p>
    </>
  );
}
