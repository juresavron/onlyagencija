// TODO(legal): Machine-drafted — review by a solicitor required before launch
// (UK GDPR / Data Protection Act 2018). Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** United Kingdom — privacy-policy body (British English). */
export function PrivacyBodyGb() {
  return (
    <div className="space-y-5">
      <ProseSection title="Who is responsible for your data">
        UKFans is the data controller for personal data processed through this
        website. We process it in accordance with the UK General Data Protection
        Regulation (UK GDPR) and the Data Protection Act 2018.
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
      <ProseSection title="What we collect and why">
        We collect only what you choose to send us: the name, email address and
        message you enter in the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        form, and the profile details creators submit through the Add profile
        form. Our servers also keep short-lived technical logs used solely to
        keep the site running and secure.
      </ProseSection>
      <ProseSection title="Lawful basis">
        We rely on your consent when you submit a form, and on our legitimate
        interest in operating and securing the directory for technical logs. We
        do not sell personal data, and we do not share it with third parties
        except where the law requires it.
      </ProseSection>
      <ProseSection title="Cookies and the age gate">
        UKFans sets a strictly necessary cookie to remember that you have
        confirmed you are 18 or over, plus basic aggregate visit statistics. No
        advertising or cross-site tracking cookies are used. You can clear
        cookies at any time through your browser settings.
      </ProseSection>
      <ProseSection title="How long we keep it">
        Correspondence is kept only as long as needed to deal with your enquiry.
        Listing details remain published until the creator asks for removal,
        after which they are deleted from the directory.
      </ProseSection>
      <ProseSection title="Your rights">
        Under the UK GDPR you have the right to access, rectify and erase your
        personal data, and to restrict or object to its processing. Send any
        request via the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        page. If you are unhappy with how we have handled your data, you may
        also complain to the Information Commissioner's Office (ICO), the UK
        supervisory authority.
      </ProseSection>
      <ProseSection title="Contact">
        UKFans. Reach us through the website's{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact form
        </Link>{" "}
        for anything relating to this policy or your personal data.
      </ProseSection>
    </div>
  );
}
