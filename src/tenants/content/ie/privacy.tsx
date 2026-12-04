// TODO(legal): Machine-drafted — solicitor review (GDPR / Irish Data
// Protection Act 2018) required before launch. Not legal advice in its
// current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Ireland — privacy-policy body (English, en-IE). */
export function PrivacyBodyIe() {
  return (
    <div className="space-y-5">
      <ProseSection title="Who is responsible for your data">
        IrelandFans acts as the data controller for personal data processed
        through this website, within the meaning of the EU General Data
        Protection Regulation (GDPR) and the Irish Data Protection Act 2018.
        IrelandFans lists creators from across the island of Ireland; if you
        contact us from Northern Ireland or elsewhere in the UK, the equivalent
        protections of the UK GDPR apply to your request. You can reach us
        through the site's{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact form
        </Link>
        .
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Data we collect automatically">
        Browsing the site also records a page view. That record contains a
        random visitor ID stored in your browser's local storage (not a cookie),
        the page address, the site that referred you, your browser's user-agent
        string, any campaign parameters in the link you arrived through, and the
        country our CDN derives from your IP address. We use it to see which
        pages and profiles people find useful. It is never sold and never used
        to build advertising profiles.
      </ProseSection>
      <ProseSection title="What we collect">
        We collect only what you choose to send us: the name, email address and
        message contents you submit through the "
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        " or "Add profile" forms. Browsing the directory itself requires no
        account and no personal details.
      </ProseSection>
      <ProseSection title="Why we process it">
        Form data is processed to answer your enquiry or to review and manage
        your directory listing — our legitimate interest in operating the
        directory, and the steps you request before and during a listing. We do
        not sell personal data and we do not share it with third parties for
        their own purposes.
      </ProseSection>
      <ProseSection title="Cookies and the age gate">
        The site sets strictly necessary cookies and local storage — for example
        to remember that you have confirmed you are 18 or over — plus basic,
        aggregate visit statistics. You can clear these at any time through your
        browser settings.
      </ProseSection>
      <ProseSection title="How long we keep data">
        Enquiry messages are kept only as long as needed to deal with them. Data
        connected to a live listing is kept while the listing remains published
        and is deleted after removal, unless a legal obligation requires longer
        retention.
      </ProseSection>
      <ProseSection title="Your rights">
        Under the GDPR and the Data Protection Act 2018 you may request access
        to, rectification or erasure of your personal data, ask us to restrict
        or object to processing, and request portability. Send any such request
        through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact form
        </Link>{" "}
        and we will respond within one month.
      </ProseSection>
      <ProseSection title="Complaints">
        If you believe we have handled your data unlawfully, you have the right
        to lodge a complaint with the Data Protection Commission (DPC),
        Ireland's supervisory authority for data protection. We would appreciate
        the chance to resolve the matter directly first.
      </ProseSection>
    </div>
  );
}
