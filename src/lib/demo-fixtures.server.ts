// Local demo fixtures — served instead of Supabase when the DEMO_FIXTURES=1
// env var is set (e.g. `wrangler dev --var DEMO_FIXTURES:1`). Lets the app
// render fully in environments without database egress (visual QA, offline
// dev, CI screenshots). Mirrors the `demo-*` rows seeded on the gr site.
import type { Creator } from "@/lib/creators";

export function demoFixturesEnabled(): boolean {
  try {
    return typeof process !== "undefined" && process.env?.DEMO_FIXTURES === "1";
  } catch {
    return false;
  }
}

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/1000`;
const cov = (seed: string) => `https://picsum.photos/seed/${seed}-c/1600/600`;

type Seed = {
  slug: string;
  name: string;
  handle: string;
  city: string;
  citySlug: string;
  age: number;
  bio: string;
  categories: string[];
  subs: string;
  likes: string;
  posts: number;
  media: number;
  price: number;
  priceFull: number | null;
  freeTrial: boolean;
  joined: string;
  verified: boolean;
  trending: boolean;
  langs: string[];
  response: string;
  persona: string;
};

const GR_SEEDS: Seed[] = [
  {
    slug: "demo-eleni",
    name: "Eleni",
    handle: "@elenigr",
    city: "Αθήνα",
    citySlug: "athina",
    age: 24,
    bio: "Fitness και lifestyle περιεχόμενο από την καρδιά της Αθήνας.",
    categories: ["Fitness", "Solo", "Lifestyle"],
    subs: "12.4k",
    likes: "380k",
    posts: 482,
    media: 1240,
    price: 9.99,
    priceFull: 14.99,
    freeTrial: true,
    joined: "2023-04",
    verified: true,
    trending: true,
    langs: ["EL", "EN"],
    response: "< 1h",
    persona:
      "Η Eleni είναι personal trainer από την Αθήνα. Καθημερινές αναρτήσεις, αποκλειστικό περιεχόμενο και άμεσες απαντήσεις.",
  },
  {
    slug: "demo-maria",
    name: "Maria",
    handle: "@mariath",
    city: "Θεσσαλονίκη",
    citySlug: "thessaloniki",
    age: 26,
    bio: "Μεσογειακές δονήσεις, αποκλειστικές φωτογραφίες και βίντεο.",
    categories: ["Bikini", "Solo", "Travel", "Beach", "Model"],
    subs: "18.1k",
    likes: "512k",
    posts: 612,
    media: 1830,
    price: 12.99,
    priceFull: null,
    freeTrial: false,
    joined: "2022-11",
    verified: true,
    trending: true,
    langs: ["EL", "EN"],
    response: "< 2h",
    persona:
      "Η Maria μοιράζεται beach περιεχόμενο και lifestyle στιγμές από τη Θεσσαλονίκη και τη Χαλκιδική.",
  },
  {
    slug: "demo-sofia",
    name: "Sofia",
    handle: "@sofiagr",
    city: "Αθήνα",
    citySlug: "athina",
    age: 23,
    bio: "Εναλλακτικό στυλ και τατουάζ, καθημερινά updates.",
    categories: ["Alt", "Solo", "Roleplay", "Tattoo"],
    subs: "8.6k",
    likes: "195k",
    posts: 351,
    media: 920,
    price: 7.99,
    priceFull: null,
    freeTrial: true,
    joined: "2024-02",
    verified: false,
    trending: false,
    langs: ["EL", "EN"],
    response: "< 3h",
    persona:
      "Η Sofia από την Αθήνα ξεχωρίζει για το εναλλακτικό της στυλ και τα τατουάζ της.",
  },
  {
    slug: "demo-katerina",
    name: "Katerina",
    handle: "@katgr",
    city: "Ηράκλειο",
    citySlug: "irakleio",
    age: 25,
    bio: "Ήλιος, θάλασσα και αποκλειστικό περιεχόμενο από την Κρήτη.",
    categories: ["Travel", "Solo", "Bikini", "Boho"],
    subs: "15.3k",
    likes: "420k",
    posts: 528,
    media: 1410,
    price: 11.49,
    priceFull: null,
    freeTrial: false,
    joined: "2023-06",
    verified: true,
    trending: true,
    langs: ["EL", "EN", "DE"],
    response: "< 1h",
    persona:
      "Η Katerina είναι travel δημιουργός από το Ηράκλειο — ηλιοβασιλέματα, παραλίες και αποκλειστικό περιεχόμενο.",
  },
  {
    slug: "demo-dimitra",
    name: "Dimitra",
    handle: "@dimitrap",
    city: "Πάτρα",
    citySlug: "patra",
    age: 27,
    bio: "Καθημερινές αναρτήσεις και προσωπική επικοινωνία.",
    categories: ["GFE", "Solo", "Chat", "Daily"],
    subs: "9.2k",
    likes: "260k",
    posts: 738,
    media: 2100,
    price: 8.99,
    priceFull: null,
    freeTrial: true,
    joined: "2023-01",
    verified: true,
    trending: false,
    langs: ["EL"],
    response: "< 30min",
    persona:
      "Η Dimitra από την Πάτρα προσφέρει αυθεντικό GFE περιεχόμενο με καθημερινές αναρτήσεις και chat 1-προς-1.",
  },
  {
    slug: "demo-anna",
    name: "Anna",
    handle: "@annagr",
    city: "Θεσσαλονίκη",
    citySlug: "thessaloniki",
    age: 22,
    bio: "Cosplay και fantasy περιεχόμενο.",
    categories: ["Cosplay", "Roleplay", "Solo"],
    subs: "21.7k",
    likes: "640k",
    posts: 294,
    media: 850,
    price: 14.99,
    priceFull: 19.99,
    freeTrial: false,
    joined: "2022-08",
    verified: true,
    trending: true,
    langs: ["EL", "EN"],
    response: "< 4h",
    persona:
      "Η Anna είναι cosplay καλλιτέχνις από τη Θεσσαλονίκη — anime, fantasy και video-game cosplay.",
  },
  {
    slug: "demo-ioanna",
    name: "Ioanna",
    handle: "@ioannagr",
    city: "Αθήνα",
    citySlug: "athina",
    age: 26,
    bio: "Yoga, χορός και wellness ρουτίνες.",
    categories: ["Yoga", "Fitness", "Solo", "Wellness"],
    subs: "11.2k",
    likes: "310k",
    posts: 389,
    media: 1050,
    price: 10.49,
    priceFull: null,
    freeTrial: true,
    joined: "2023-03",
    verified: true,
    trending: false,
    langs: ["EL", "EN"],
    response: "< 1h",
    persona:
      "Η Ioanna είναι δασκάλα yoga από την Αθήνα — ευλυγισία, χορός και wellness με αποκλειστικό περιεχόμενο.",
  },
  {
    slug: "demo-eirini",
    name: "Eirini",
    handle: "@eirinigr",
    city: "Ηράκλειο",
    citySlug: "irakleio",
    age: 24,
    bio: "Παραλίες, μαγιό και καλοκαιρινή διάθεση.",
    categories: ["Bikini", "Solo", "Travel", "Beach"],
    subs: "10.8k",
    likes: "289k",
    posts: 318,
    media: 890,
    price: 9.99,
    priceFull: null,
    freeTrial: false,
    joined: "2024-03",
    verified: true,
    trending: true,
    langs: ["EL", "EN"],
    response: "< 2h",
    persona:
      "Η Eirini από το Ηράκλειο μοιράζεται beach και bikini περιεχόμενο από τις παραλίες της Κρήτης.",
  },
];

const toCreator = (s: Seed): Creator => ({
  slug: s.slug,
  name: s.name,
  handle: s.handle,
  city: s.city,
  citySlug: s.citySlug,
  age: s.age,
  bio: s.bio,
  bioLong: s.persona,
  description: s.persona,
  categories: s.categories,
  image: img(s.slug),
  cover: cov(s.slug),
  subscribers: s.subs,
  likes: s.likes,
  posts: s.posts,
  media: s.media,
  price: s.price,
  priceFull: s.priceFull,
  freeTrial: s.freeTrial,
  joined: s.joined,
  verified: s.verified,
  trending: s.trending,
  languages: s.langs,
  responseTime: s.response,
  profileUrl: null,
  instagram: s.handle.replace("@", ""),
  tiktok: s.handle.replace("@", ""),
});

const FIXTURES: Record<string, Creator[]> = {
  gr: GR_SEEDS.map(toCreator),
};

/** Fixture creators for a site (empty for sites without a fixture set). */
export function fixtureCreators(siteId: string): Creator[] {
  return FIXTURES[siteId] ?? [];
}
