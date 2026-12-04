import { Link } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { useT, useTenant } from "@/hooks/useTenant";
import { getContent } from "@/tenants/content";

type City = { slug: string; name: string };

/** Homepage long-form SEO prose block + "browse by city" chip list. */
export function DirectoryIntro({ cities }: { cities: City[] }) {
  const t = useT();
  const tenant = useTenant();
  const { homeIntro: HomeIntro } = getContent(tenant.key);

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        {/* Centered Edition: header centers; prose stays left-aligned in a
            centered column for long-form readability. */}
        <div className="text-center">
          <div className="eyebrow eyebrow-rule text-primary">
            {t("home.intro.eyebrow")}
          </div>
          <h2 className="h2 mt-2 text-balance">{t("home.intro.title")}</h2>
        </div>

        <div className="prose-editorial mx-auto mt-6">
          <HomeIntro />
        </div>

        {cities.length > 0 && (
          <>
            <h3 className="h3 mt-12 text-balance text-center text-foreground">
              {t("home.intro.citiesTitle")}
            </h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {cities.map((ct) => (
                <li key={ct.slug}>
                  <Link
                    to="/city/$city"
                    params={{ city: ct.slug }}
                    className="chip chip-sm"
                  >
                    {ct.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Section>
  );
}
