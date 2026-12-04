// TODO(legal): Machine-drafted — review by a solicitor qualified in England
// and Wales required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** United Kingdom — terms-of-use body (British English). */
export function TermsBodyGb() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. What UKFans is">
        UKFans is an independent directory of publicly available OnlyFans
        creator profiles from the United Kingdom. We are not affiliated with,
        endorsed by or connected to the platform or Fenix International Limited
        in any way, and we host no adult content of any kind.
      </ProseSection>
      <ProseSection title="2. Adults only">
        This website is intended exclusively for adults. By accessing UKFans you
        confirm that you are at least 18 years old and legally permitted to view
        such material where you live.
      </ProseSection>
      <ProseSection title="3. Accuracy of listings">
        Listing details are compiled from public sources and from creators' own
        submissions. Prices, categories and availability can change without
        notice, so always rely on the creator's official account for the current
        position. We correct or remove outdated listings when we become aware of
        them.
      </ProseSection>
      <ProseSection title="4. Your submissions">
        By submitting details through the Add profile form you warrant that you
        own the profile in question, or are authorised to act for the person who
        does, and that everything you submit is accurate. We may edit
        submissions for style, decline them, or remove a published listing at
        our discretion.
      </ProseSection>
      <ProseSection title="5. Acceptable use">
        You agree not to scrape, copy or republish the directory in bulk, not to
        access it by automated means, and not to use any information found here
        to harass, impersonate or deceive anyone.
      </ProseSection>
      <ProseSection title="6. Third-party links">
        Links to creators' accounts take you off UKFans and onto the platform,
        which has its own terms, prices and policies. We are not responsible for
        anything on external sites.
      </ProseSection>
      <ProseSection title="7. Liability">
        UKFans is provided "as is" and free of charge. To the fullest extent
        permitted by law, we exclude liability for any loss arising from your
        use of the directory or of any site it links to.
      </ProseSection>
      <ProseSection title="8. Governing law">
        These terms are governed by the law of England and Wales, and any
        dispute is subject to the exclusive jurisdiction of the courts of
        England and Wales.
      </ProseSection>
      <ProseSection title="9. Contact">
        Questions about these terms are welcome via the{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        page.
      </ProseSection>
    </div>
  );
}
