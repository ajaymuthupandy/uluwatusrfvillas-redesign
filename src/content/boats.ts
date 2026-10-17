export type Trip = { kind: string; title: string; image: string; season?: string; prices: [string, string][]; text: string };

export type Boat = {
  slug: "pagi-bumi" | "pura-laut";
  name: string;
  tag: string;
  hero: string;
  line: string;
  specs: [string, string][];
  points: { title: string; text: string }[];
  gallery: string[];
  trips?: Trip[];
};

const P = (f: string) => `/images/boats/pagi-bumi/${f}`;
const L = (f: string) => `/images/boats/pura-laut/${f}`;

export const boats: Boat[] = [
  {
    slug: "pagi-bumi",
    name: "The Pagi Bumi",
    tag: "The Floating Villa",
    hero: P("usv-pagi-bumi-hero.jpg"),
    line: "A 33-metre classic Phinisi, hand-built from ironwood and teak by the seafaring communities of South Sulawesi.",
    specs: [
      ["Length", "33 m"],
      ["Cabins", "3 · full AC"],
      ["Built", "South Sulawesi"],
      ["Timber", "Ironwood & teak"],
    ],
    points: [
      { title: "Accommodation & interior", text: "Three cabins with full central AC, and open-plan living clad in warm natural wood." },
      { title: "The onboard experience", text: "Sunrise coffee or evening cocktails on the rooftop deck. Charters include chef-prepared meals and fresh juices." },
      { title: "Silent anchor", text: "In a national park or a remote bay we shut down every engine and generator. Just birdsong and the lap of waves." },
    ],
    gallery: ["usv-pagi-bumi-2.jpg", "usv-pagi-bumi-3.jpg", "usv-pagi-bumi-4.jpg", "usv-pagi-bumi-5.jpg", "usv-pagi-bumi-6.jpg", "usv-pagi-bumi-8.jpg", "usv-pagi-bumi-7.jpg"].map(P),
  },
  {
    slug: "pura-laut",
    name: "The Pura Laut",
    tag: "The Strike Vessel",
    hero: L("usv-pura-laut-hero.jpg"),
    line: "An 11-metre aluminium power boat built for precision and pace — to get you to the break before the wind shifts.",
    specs: [
      ["Length", "11 m"],
      ["Engines", "Twin 300hp"],
      ["Cruising", "30 knots"],
      ["Capacity", "9 guests · 3 crew"],
    ],
    points: [
      { title: "Strike missions", text: "Efficient crossings to Nusa Penida & Lembongan, Desert Point, G-Land, East Bali and West Lombok." },
      { title: "Onboard gear", text: "A 20hp TakaCat tender for beach pick-ups and drop-offs right to the line-up." },
      { title: "Departures", text: "Two departure hubs, chosen by destination and sea conditions." },
    ],
    gallery: ["usv-pura-laut-1.jpg", "usv-pura-laut-2.jpg", "usv-pura-laut-3.jpg"].map(L),
    trips: [
      {
        kind: "Ocean adventures",
        title: "Snorkelling & fishing — Nusa Penida & Lembongan",
        image: L("Snorkeling-Fishing.jpg"),
        season: "Runs all year",
        prices: [["Full day", "IDR 29,500,000"]],
        text: "Fish, snorkel with the mantas and swim over coral gardens, with the option to dine at a beach club.",
      },
      {
        kind: "Ocean adventures",
        title: "National park adventure",
        image: L("National-Park-Adventure.jpg"),
        season: "March – May · October – December",
        prices: [["Full day", "IDR 29,500,000"]],
        text: "Playful dolphins, whale sharks in their natural habitat and secluded white sand beaches.",
      },
      {
        kind: "Surf strikes",
        title: "G-Land",
        image: L("Surf-Strike-Mission.jpg"),
        prices: [
          ["Full day", "IDR 36,000,000"],
          ["Overnight", "IDR 50,000,000"],
        ],
        text: "Surf one of Grajagan's 8 breaks and make it back for sunset in Uluwatu.",
      },
      {
        kind: "Surf strikes",
        title: "Desert Point",
        image: L("Surf-Strike-Mission-to-Desert-Point.jpg"),
        prices: [
          ["Full day", "IDR 32,500,000"],
          ["Overnight", "IDR 45,000,000"],
        ],
        text: "An early start for Lombok to crack the morning session — barreling lefts all day.",
      },
      {
        kind: "Private charters",
        title: "Private cruise",
        image: L("Private-Cruise.jpg"),
        prices: [["Half day", "IDR 20,000,000"]],
        text: "Pick-up from Padang Padang Beach, then follow the coastline for a different perspective of Bali.",
      },
    ],
  },
];

export const boatBySlug = (slug: string) => boats.find((b) => b.slug === slug);
