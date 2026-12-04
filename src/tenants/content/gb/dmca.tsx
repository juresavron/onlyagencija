// TODO(legal): Machine-drafted — solicitor review required before launch
// (DMCA / UK Copyright, Designs and Patents Act 1988 takedown wording).
import { Link } from "@tanstack/react-router";

/** United Kingdom — DMCA / content-report body (British English). */
export function DmcaBodyGb() {
  return (
    <>
      <p className="text-muted-foreground">
        UKFans is a directory: we host no adult content, and every image and
        description on the site refers to publicly available profile
        information. If a listing concerns you — whether you are the creator it
        describes, a copyright holder, or someone acting on their behalf — we
        will deal with it quickly.
      </p>
      <p className="mt-4 text-muted-foreground">
        Send your report through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        page and include the following:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>The exact UKFans URL(s) of the listing concerned</li>
        <li>
          Your relationship to it (listed creator, rights holder, or authorised
          agent)
        </li>
        <li>
          For copyright claims: identification of the original work and a
          statement of your good-faith belief that its use is unauthorised
        </li>
        <li>Evidence of identity or ownership, where applicable</li>
        <li>An email address we can reply to</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        We acknowledge every report and remove verified listings within 48 hours
        of confirming the request. Complaints under the US DMCA and under UK
        copyright law are handled through this same process.
      </p>
    </>
  );
}
