// TODO(legal): Machine-drafted — legal review required before launch
// (UK GDPR and the Data Protection Act 2018). Not legal advice in its
// current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Scotland — privacy-policy body (English, en-GB). */
export function PrivacyBodySct() {
  return (
    <div className="space-y-5">
      <ProseSection title="The short version">
        ScotlandFans collects as little as possible. You can browse the entire
        directory without creating an account, and we only hold personal data
        that you choose to send us yourself.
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
        When you use the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        or Add profile forms we receive the details you type in — typically a
        name or alias, an email address and the content of your message or
        listing. That is the only personal data we gather.
      </ProseSection>
      <ProseSection title="Why we use it, and on what basis">
        We process this data solely to answer your enquiry or to review and
        publish your listing — our legitimate interest in running the directory
        under UK GDPR. We never sell personal data and never share it with third
        parties for marketing.
      </ProseSection>
      <ProseSection title="Cookies">
        We use strictly necessary cookies — chiefly to remember that you have
        confirmed you are 18 or over — plus basic, aggregated visit statistics.
        You can clear or block cookies at any time in your browser settings.
      </ProseSection>
      <ProseSection title="How long we keep your data">
        We keep the messages you send through our forms only for as long as we
        need them to deal with your request, and for no more than twelve months,
        after which they are deleted.
      </ProseSection>
      <ProseSection title="Your rights">
        Under the UK GDPR and the Data Protection Act 2018 you have the right to
        access, correct and erase your personal data, and to object to or
        restrict its processing. Send any request through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        page. If you are unhappy with how we handle your data, you can complain
        to the Information Commissioner&apos;s Office (ICO), the UK&apos;s data
        protection regulator.
      </ProseSection>
      <ProseSection title="Data controller">
        The data controller is ScotlandFans. Reach us through the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          contact form
        </Link>{" "}
        on this site.
      </ProseSection>
    </div>
  );
}
