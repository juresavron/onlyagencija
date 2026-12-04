// TODO(legal): Machine-drafted — legal review required before launch
// (DMCA-style notice wording / Copyright Act 1968 (Cth) takedown framing).
import { Link } from "@tanstack/react-router";

/** Australia — DMCA / content-report body (English, en-AU). */
export function DmcaBodyAu() {
  return (
    <>
      <p className="text-muted-foreground">
        AustraliaFans is a directory, not a host: every image and description
        on the site points to publicly available material on the creator's own
        official account. We still take ownership seriously. If a listing is
        your profile and you want it removed, if it uses material you hold
        copyright in, or if something else about it is wrong, send a report
        through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact
        </Link>{" "}
        page with the following:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>The URL of the listing on AustraliaFans</li>
        <li>
          The basis of your report — profile owner, copyright holder, or other
        </li>
        <li>
          Evidence of ownership or identity, where your request relies on it
        </li>
        <li>An email address we can reply to</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Every report gets a reply. Once a request is verified, the listing
        concerned is taken down within 48 hours.
      </p>
    </>
  );
}
