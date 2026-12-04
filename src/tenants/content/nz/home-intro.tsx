import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroNz() {
  return (
    <>
      <p>
        {
          "Browse OnlyFans New Zealand with NewZealandFans, an independent selection of public creator profiles. Compare the listed accounts by category, recorded location and subscription price, then visit the official profile for the current offer."
        }
      </p>
      <p>
        {
          "City pages group profiles by their recorded location. A location that has not been disclosed stays unspecified. Featured international profiles can also appear in the directory; inclusion does not establish nationality or residence."
        }
      </p>
      <p>
        {
          "Listed prices are indications in US dollars (USD). Check the official account before subscribing: prices, offers and availability can change. A temporary free trial is different from an ongoing free subscription, and extra content may cost more."
        }
      </p>
      <p>
        {
          "Browsing the directory is free and reserved for adults aged 18 or over. Subscriptions and payments take place on the external platform."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Submit a profile"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"How the directory works"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Terms of use"}
        </Link>
      </p>
    </>
  );
}
