// TODO(legal): Machine-drafted — legal review required before launch
// (DMCA-style notice wording / Copyright Act 1994 takedown framing).
import { Link } from "@tanstack/react-router";

/** New Zealand — DMCA / content-report body (English, en-NZ). */
export function DmcaBodyNz() {
  return (
    <>
      <p className="text-muted-foreground">
        NewZealandFans hosts no adult content of its own — every image and
        description in the directory points back to publicly available
        material on a creator's official account. Ownership still matters to
        us. If a listing shows your profile and you want it gone, if it uses
        material you hold copyright in, or if anything else about it is
        wrong, send a report through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact
        </Link>{" "}
        page and include:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>The URL of the listing on NewZealandFans</li>
        <li>
          The grounds for your report — profile owner, copyright holder, or
          other
        </li>
        <li>
          Evidence of ownership or identity, where your request depends on it
        </li>
        <li>An email address we can reply to</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Every report is answered. Once a request is verified, the listing in
        question comes down within 48 hours.
      </p>
    </>
  );
}
