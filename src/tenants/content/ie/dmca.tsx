// TODO(legal): Machine-drafted — solicitor review required before launch
// (DMCA-style notice wording / EU Copyright Directive takedown framing).
import { Link } from "@tanstack/react-router";

/** Ireland — DMCA / content-report body (English, en-IE). */
export function DmcaBodyIe() {
  return (
    <>
      <p className="text-muted-foreground">
        IrelandFans hosts no adult content of its own — every image and
        description in the directory points to publicly available material. Even
        so, we take ownership and copyright seriously. If a listing concerns you
        — because it is your profile and you want it gone, because it uses
        material you hold rights in, or for any other reason — send a report
        through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact
        </Link>{" "}
        page and include the following:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>The address (URL) of the listing on IrelandFans</li>
        <li>
          The basis of your report — profile owner, rights holder, or other
        </li>
        <li>
          Evidence of ownership or identity, where the report relies on it
        </li>
        <li>An email address we can reply to</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Every report receives a reply. Once a request is verified, the listing
        concerned is taken down within 48 hours.
      </p>
    </>
  );
}
