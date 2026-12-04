import type { Creator } from "@/lib/creators";
import type { SiteConfig } from "@/tenants";

const marketShortlistCopy = {
  hr: {
    title: "OnlyFans Hrvatska: kako odabrati najbolje profile",
    intro: "Usporedi profile povezane s Hrvatskom i provjeri što uključuje pretplata prije nego što otvoriš službeni profil.",
    guide: "Kako usporediti profile",
    criteria: "U uži izbor ulaze do tri profila s izvorom koji potvrđuje državljanstvo ili prebivalište u Hrvatskoj. Prednost imaju profili s provjerenom cijenom, a zatim ih prikazujemo abecedno.",
    prices: "Provjeri cijenu i uvjete na službenom profilu. Besplatna pretplata, vremenski ograničena proba i dodatni sadržaj koji se naplaćuje različite su ponude.",
    shortlist: "Profili s provjerenom vezom s Hrvatskom",
    empty: "Uži izbor objavit ćemo kad bude dostupan profil s provjerenom vezom s Hrvatskom. U međuvremenu možeš pregledati cijeli imenik.",
    residency: "Prebivalište u Hrvatskoj",
    nationality: "Hrvatsko državljanstvo",
    checked: "Provjereno",
    price: "Provjerena cijena",
    directory: "Pregledaj cijeli imenik",
    cities: "Pregledaj gradove",
    recommended: "Preporuke iz imenika",
  },
  ba: {
    title: "OnlyFans Bosna i Hercegovina: kako izabrati najbolje profile",
    intro: "Uporedi profile povezane s Bosnom i Hercegovinom i provjeri šta pretplata obuhvata prije nego što otvoriš službeni profil.",
    guide: "Kako uporediti profile",
    criteria: "U uži izbor ulaze do tri profila s izvorom koji potvrđuje državljanstvo ili prebivalište u Bosni i Hercegovini. Prednost imaju profili s provjerenom cijenom, a zatim ih prikazujemo abecedno.",
    prices: "Provjeri cijenu i uslove na službenom profilu. Besplatna pretplata, probni period ograničenog trajanja i dodatni sadržaj uz doplatu različite su ponude.",
    shortlist: "Profili s provjerenom vezom s Bosnom i Hercegovinom",
    empty: "Uži izbor objavit ćemo kada bude dostupan profil s provjerenom vezom s Bosnom i Hercegovinom. U međuvremenu možeš pogledati cijeli imenik.",
    residency: "Prebivalište u Bosni i Hercegovini",
    nationality: "Državljanstvo Bosne i Hercegovine",
    checked: "Provjereno",
    price: "Provjerena cijena",
    directory: "Pogledaj cijeli imenik",
    cities: "Pogledaj gradove",
    recommended: "Preporuke iz imenika",
  },
};

export function getMarketShortlistCopy(tenant: SiteConfig) {
  return tenant.key === "hr" || tenant.key === "ba"
    ? marketShortlistCopy[tenant.key]
    : undefined;
}

/** Creator evidence has already been sanitized by the public roster loader. */
export function selectMarketShortlist(
  tenant: SiteConfig,
  creators: readonly Creator[],
) {
  return creators
    .flatMap((creator) => {
      const location = creator.evidence?.location;
      if (
        !location ||
        location.countryCode !== tenant.addressCountry ||
        (location.countryBasis !== "residency" &&
          location.countryBasis !== "nationality")
      )
        return [];
      return [{ creator, location }];
    })
    .sort(
      (a, b) =>
        Number(Boolean(b.creator.evidence?.price)) -
          Number(Boolean(a.creator.evidence?.price)) ||
        a.creator.name.localeCompare(b.creator.name, tenant.locale.intl) ||
        a.creator.slug.localeCompare(b.creator.slug),
    )
    .slice(0, 3);
}
