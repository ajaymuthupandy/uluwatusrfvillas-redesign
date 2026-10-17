export const BOOKING_URL = "https://betabookings8.rmscloud.com/Search/Index/14236/173/?Y=1";
export const MANA_RESERVE_URL = "https://www.tablecheck.com/en/uluwatu-surf-villas-mana/reserve/message?utm_source=website";
export const INSTAGRAM_URL = "https://www.instagram.com/uluwatusurfvillas/";
export const YOUTUBE_URL = "https://www.youtube.com/@uluwatusurfvillas4471/";
export const WHATSAPP_URL = "https://wa.me/62817555421";
export const MAP_URL = "https://goo.gl/maps/bSdJhngWWsGg3VMM7";

export const CONTACT = {
  address: "Jalan Pantai Suluban, Uluwatu, Pecatu, Bali, Indonesia",
  phone: "+62 817 555 421",
  phoneHref: "tel:+62817555421",
  manaPhone: "+62 817 555 365",
  reservationsHours: "10am – 8pm",
  checkIn: "3:00pm",
  checkOut: "11:00am",
  emails: {
    general: "info@uluwatusurfvillas.com",
    reservations: "reservations@uluwatusurfvillas.com",
    marketing: "marketing@uluwatusurfvillas.com",
    events: "events@uluwatusurfvillas.com",
    mana: "mana@uluwatusurfvillas.com",
  },
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Villas", href: "/villas" },
  { label: "Food", href: "/restaurant" },
  { label: "Yoga", href: "/yoga" },
  { label: "Surf", href: "/surf" },
  { label: "Skate", href: "/skate" },
  { label: "Boat Charters", href: "/boat-charters" },
  {
    label: "Events",
    href: "/weddings",
    children: [
      { label: "Weddings", href: "/weddings" },
      { label: "Retreats", href: "/retreats" },
      { label: "Workshops", href: "/workshops" },
      { label: "Mana Gallery", href: "/mana-gallery" },
      { label: "Keris Cup", href: "/keris-cup" },
    ],
  },
  {
    label: "About",
    href: "/history",
    children: [
      { label: "History", href: "/history" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Property Map", href: "/property-map" },
    ],
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "Newsletter", href: "/newsletter" },
      { label: "Past Events", href: "/past-events" },
      { label: "Press", href: "/press" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
