import type { BlogPost } from "./types";

const copy = {
  it: {
    locale: "it-IT",
    prefix: "scelte-della-settimana",
    title: "OnlyFans Italia: i profili della settimana",
    description:
      "Una selezione settimanale dalla directory per l’Italia. Apri le schede per trovare i link ufficiali e consultare i dettagli dei profili.",
    heading: "Come scegliamo i profili",
    method:
      "La selezione ruota tra i profili pubblici di maggiorenni nella directory per l’Italia. Diamo precedenza a chi è apparso meno di recente, poi ai profili con più Mi piace registrati. I conteggi sono approssimativi e risalgono alla selezione. La presenza nella directory non indica dove vive una persona.",
    profiles: "I profili selezionati",
    likes: (count: string) => "Circa " + count + " Mi piace alla selezione",
  },
  hr: {
    locale: "hr-HR",
    prefix: "tjedni-izbor",
    title: "OnlyFans Hrvatska: top profili tjedna",
    description:
      "Tjedni izbor iz direktorija za Hrvatsku. Otvori pojedini profil za detalje i službenu poveznicu na OnlyFans.",
    heading: "Kako biramo profile",
    method:
      "U izbor ulaze javni profili punoljetnih osoba iz direktorija za Hrvatsku. Prednost imaju profili koji su rjeđe bili u nedavnim izdanjima, zatim oni s više zabilježenih oznaka „sviđa mi se”. Brojevi su približni i odnose se na trenutak odabira. Uvrštenje u direktorij ne govori gdje osoba živi.",
    profiles: "Odabrani profili",
    likes: (count: string) =>
      "Približno oznaka „sviđa mi se” pri odabiru: " + count,
  },
  ch: {
    locale: "de-CH",
    prefix: "profile-der-woche",
    title: "OnlyFans Schweiz: Profile der Woche",
    description:
      "Eine wöchentliche Auswahl aus dem Verzeichnis für die Schweiz. Jede Profilseite zeigt die Details und verlinkt zum offiziellen OnlyFans-Konto.",
    heading: "Wie die Auswahl entsteht",
    method:
      "Für die Auswahl kommen öffentlich gelistete Profile volljähriger Personen aus dem Verzeichnis für die Schweiz infrage. Vorrang haben Profile, deren letzte Erwähnung am längsten zurückliegt, danach entscheidet die erfasste Anzahl Likes. Die Zahlen sind gerundet und stammen vom Zeitpunkt der Auswahl. Die Listung gibt keine Auskunft über den Wohnort.",
    profiles: "Die ausgewählten Profile",
    likes: (count: string) =>
      "Rund " + count + " Likes zum Zeitpunkt der Auswahl",
  },
  de: {
    locale: "de-DE",
    prefix: "profile-der-woche",
    title: "OnlyFans Deutschland: Profile der Woche",
    description:
      "Eine wöchentliche Auswahl aus dem Verzeichnis für Deutschland. Auf den Profilseiten findest du weitere Angaben und den Link zum offiziellen OnlyFans-Konto.",
    heading: "So wählen wir aus",
    method:
      "Ausgewählt werden öffentlich gelistete Profile volljähriger Personen aus dem Verzeichnis für Deutschland. Wer am längsten nicht vorgestellt wurde, kommt zuerst zum Zug, danach zählt die erfasste Anzahl Likes. Die gerundeten Zahlen stammen vom Zeitpunkt der Auswahl. Aus dem Verzeichniseintrag lässt sich kein Wohnort ableiten.",
    profiles: "Die ausgewählten Profile",
    likes: (count: string) =>
      "Rund " + count + " Likes zum Zeitpunkt der Auswahl",
  },
};

export function isWeeklyBlogMarket(key: string): key is keyof typeof copy {
  return Object.hasOwn(copy, key);
}

export function weeklyBlogDate(key: string, slug: string) {
  if (!isWeeklyBlogMarket(key)) return null;
  const prefix = copy[key].prefix + "-";
  if (!slug.startsWith(prefix)) return null;
  const date = slug.slice(prefix.length);
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date)) return null;
  const week = new Date(date);
  return Number.isFinite(week.getTime()) &&
    week.toISOString().slice(0, 10) === date &&
    week.getUTCDay() === 0
    ? date
    : null;
}

type Profile = {
  slug: string;
  name: string;
  handle: string;
  recorded_likes: number | null;
};

export function weeklyBlogPost(
  key: keyof typeof copy,
  weekStart: string,
  publishedAt: string,
  profiles: Profile[],
): BlogPost {
  const labels = copy[key];
  const date = new Intl.DateTimeFormat(labels.locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(weekStart));
  const number = new Intl.NumberFormat(labels.locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return {
    slug: labels.prefix + "-" + weekStart,
    title: labels.title + " · " + date,
    description: labels.description,
    directoryLink: "/creators",
    sections: [{ heading: labels.heading, paragraphs: [labels.method] }],
    weekly: {
      publishedAt,
      date: new Intl.DateTimeFormat(labels.locale, {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(publishedAt)),
      heading: labels.profiles,
      profiles: profiles.map(({ slug, name, handle, recorded_likes }) => ({
        slug,
        name,
        handle,
        likes:
          recorded_likes === null
            ? null
            : labels.likes(number.format(recorded_likes)),
      })),
    },
  };
}
