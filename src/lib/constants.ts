export type ImageSlot =
  | "hero"
  | "bagel-istanbul"
  | "bagel-avocado"
  | "waffle-bayts"
  | "waffle-chocy"
  | "cake-redvelvet"
  | "cake-blueberry"
  | "drink-matcha"
  | "interior-1"
  | "interior-2";

export type ImageReference = {
  alt: string;
  replaceWith: string;
  slot: ImageSlot;
};

export type NavLink = {
  href: string;
  label: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  image: ImageReference;
};

export type HighlightItem = {
  description: string;
  icon: "badge-check" | "coffee" | "bagel";
  title: string;
};

export type MenuItem = {
  description: string;
  image: ImageReference;
  name: string;
};

export type MenuCategory = {
  id: "bagels" | "waffles" | "drinks" | "cakes";
  items: MenuItem[];
  label: string;
};

export type MenuPageContent = {
  backLink: NavLink;
  downloadLink: string;
  eyebrow: string;
  heading: string;
  pdfEmbedLink: string;
  pdfLinkLabel: string;
  previewHeading: string;
  summary: string;
};

export type ReviewItem = {
  author: string;
  image: string;
  role: string;
  quote: string;
};

export type ReviewsContent = {
  buttonLabel: string;
  buttonLink: string;
  eyebrow: string;
  heading: string;
  items: ReviewItem[];
  summary: string;
};

export type AboutContent = {
  body: string[];
  button: NavLink;
  eyebrow: string;
  gallery: ImageReference[];
  heading: string;
  teaserDescription: string;
  teaserTitle: string;
};

export type VisitUsContent = {
  addressLines: string[];
  directions: NavLink;
  eyebrow: string;
  heading: string;
  hours: Array<{ days: string; hours: string }>;
  mapEmbedUrl: string;
  summary: string;
};

export type FooterContent = {
  copyright: string;
  googleMapsLink: string;
  instagramLink: string;
  tagline: string;
  title: string;
  locationNote: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
];

export const HERO_CONTENT: HeroContent = {
  eyebrow: "Coffee Bayt · Nuremberg",
  title: "Where Every Bite Feels Like Home",
  description: "Halal · Bagels · Waffles · Specialty Coffee · Nuremberg",
  primaryCta: { href: "#menu", label: "View Menu" },
  secondaryCta: { href: "#visit", label: "Find Us" },
  image: {
    alt: "A warm Coffee Bayt hero scene with rich coffee and soft cafe lighting.",
    slot: "hero",
    replaceWith:
      "A hero Instagram shot of the cafe atmosphere, ideally coffee, table styling, and warm lighting.",
  },
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    icon: "badge-check",
    title: "Halal Certified",
    description: "Prepared with care and halal-friendly ingredients throughout the menu.",
  },
  {
    icon: "coffee",
    title: "Specialty Coffee",
    description: "Machhörndl Roastery beans brewed for silky espresso and balanced filter coffee.",
  },
  {
    icon: "bagel",
    title: "Fresh Bagels Daily",
    description: "Our signature bagels are built for brunch, comfort, and generous fillings.",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "bagels",
    label: "Bagels",
    items: [
      {
        name: "Istanbul Bagel",
        description: "Loaded with savoury Turkish-inspired layers and a satisfying toasted finish.",
        image: {
          alt: "A close-up placeholder for the Istanbul bagel.",
          slot: "bagel-istanbul",
          replaceWith:
            "An Instagram photo of the Istanbul bagel, ideally plated close-up with visible fillings.",
        },
      },
      {
        name: "Avocado Bagel",
        description: "Creamy avocado, crisp greens, and a bright finish for an easy favourite.",
        image: {
          alt: "A placeholder image for the avocado bagel.",
          slot: "bagel-avocado",
          replaceWith:
            "An Instagram photo of the avocado bagel with fresh avocado texture and toppings visible.",
        },
      },
    ],
  },
  {
    id: "waffles",
    label: "Waffles",
    items: [
      {
        name: "Bayt’s Waffle",
        description: "Golden, fluffy, and finished for a cozy brunch plate.",
        image: {
          alt: "A placeholder image for Bayt's waffle.",
          slot: "waffle-bayts",
          replaceWith:
            "An Instagram photo of Bayt's waffle, plated with toppings and warm cafe styling.",
        },
      },
      {
        name: "Chocy Island",
        description: "Chocolate-forward, indulgent, and built for weekend cravings.",
        image: {
          alt: "A placeholder image for the Chocy Island waffle.",
          slot: "waffle-chocy",
          replaceWith:
            "An Instagram photo of the Chocy Island waffle with visible chocolate sauce or toppings.",
        },
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Iced Strawberry Matcha",
        description: "Refreshing, creamy, and one of the most photographed drinks in the house.",
        image: {
          alt: "A placeholder image for the iced strawberry matcha drink.",
          slot: "drink-matcha",
          replaceWith:
            "An Instagram photo of the iced strawberry matcha with layered color and branded table styling.",
        },
      },
    ],
  },
  {
    id: "cakes",
    label: "Cakes",
    items: [
      {
        name: "Red Velvet Slice",
        description: "Soft layers with a polished finish that pairs naturally with espresso.",
        image: {
          alt: "A placeholder image for the red velvet cake slice.",
          slot: "cake-redvelvet",
          replaceWith:
            "An Instagram photo of the red velvet cake slice with frosting detail and plate styling.",
        },
      },
      {
        name: "Blueberry Cheesecake",
        description: "Creamy, smooth, and finished with a fruit-forward top layer.",
        image: {
          alt: "A placeholder image for the blueberry cheesecake slice.",
          slot: "cake-blueberry",
          replaceWith:
            "An Instagram photo of the blueberry cheesecake with topping texture clearly visible.",
        },
      },
    ],
  },
];

export const MENU_PAGE_CONTENT: MenuPageContent = {
  eyebrow: "Full menu",
  heading: "Browse the full Coffee Bayt menu in one dedicated place.",
  summary:
    "Use the curated sections for a quick scan, then open or download the full print menu below for the complete offering.",
  previewHeading: "Curated highlights",
  pdfLinkLabel: "Download full menu PDF",
  downloadLink: "/documents/coffee-bayt-full-menu.pdf",
  pdfEmbedLink: "/documents/coffee-bayt-full-menu.pdf#view=FitH",
  backLink: {
    href: "/",
    label: "Back to homepage",
  },
};

export const REVIEWS_CONTENT: ReviewsContent = {
  eyebrow: "Loved by the locals",
  heading: "4.8 / 5 from 656 Google reviews",
  summary:
    "Real customer feedback consistently points to warm service, standout matcha and coffee, and bagels or waffles worth coming back for.",
  buttonLabel: "Read all reviews",
  buttonLink: "https://maps.google.com/?cid=6234639516640862588",
  items: [
    {
      author: "Valeria",
      role: "Tripadvisor · May 2024",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80",
      quote:
        "We returned twice because we fell in love with stullen Avola. Very kind staff, fresh products, and a quiet, intimate location.",
    },
    {
      author: "Rita Vitagliano",
      role: "Tripadvisor · Jan 2024",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
      quote:
        "Best coffee and matcha in town, and the people working there are always friendly, kind, and at your disposal.",
    },
    {
      author: "Mike",
      role: "Tripadvisor · May 2023",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
      quote:
        "The Avocada bagel, Salami bagel and Bayts Favorit waffle were fantastic, and the blueberry cheesecake made breakfast even better.",
    },
    {
      author: "Werner V",
      role: "Tripadvisor · May 2025",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
      quote:
        "I drank the second best cappuccino outside of Italy here, and the owner was very friendly and attentive.",
    },
    {
      author: "Birkan K",
      role: "Tripadvisor · Nov 2024",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&q=80",
      quote:
        "I love the atmosphere, I love everything that is offered, and I feel like I am in my living room.",
    },
    {
      author: "enrico",
      role: "Tripadvisor · Nov 2025",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=160&q=80",
      quote:
        "Great products and great drinks, with friendly and competent advice plus warm and charming service.",
    },
  ],
};

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: "A modern heirloom in Nuremberg",
  heading: "Family-run, warm-toned, and built for lingering a little longer.",
  body: [
    "Coffee Bayt brings together specialty coffee, halal comfort food, and a sense of welcome that feels immediate from the first sip.",
    "From Machhörndl Roastery beans to brunch favourites that photograph as well as they taste, the cafe balances a polished look with an easy, familiar atmosphere.",
  ],
  teaserTitle: "Follow the latest drops on Instagram",
  teaserDescription:
    "Each slot below maps directly to a replaceable Instagram image, so refreshing the site later is a simple image swap instead of a redesign.",
  button: {
    href: "https://www.instagram.com/coffeebayt.nuernberg",
    label: "Follow us on Instagram",
  },
  gallery: [
    {
      alt: "A placeholder interior photo of Coffee Bayt.",
      slot: "interior-1",
      replaceWith:
        "An Instagram photo of the cafe interior showing seating, warmth, or the service counter.",
    },
    {
      alt: "A second placeholder interior or lifestyle photo from Coffee Bayt.",
      slot: "interior-2",
      replaceWith:
        "A second Instagram photo showing either the cafe interior, staff in action, or a styled product moment.",
    },
  ],
};

export const VISIT_US_CONTENT: VisitUsContent = {
  eyebrow: "Visit us",
  heading: "Find Coffee Bayt in the centre of Nuremberg.",
  summary:
    "Easy to reach for a daytime coffee stop, a weekend brunch plan, or a quick reset between errands in the city.",
  hours: [
    { days: "Monday – Saturday", hours: "10:00 – 18:00" },
    { days: "Sunday", hours: "11:00 – 17:30" },
  ],
  addressLines: ["Karl-Grillenberger-Str. 40", "90402 Nürnberg", "Germany"],
  directions: {
    href: "https://maps.google.com/?cid=6234639516640862588",
    label: "Get Directions",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Karl-Grillenberger-Str.%2040,%2090402%20N%C3%BCrnberg&output=embed",
};

export const FOOTER_CONTENT: FooterContent = {
  title: "Coffee Bayt",
  tagline:
    "Handcrafted specialty coffee, halal brunch favourites, and a softer pace in central Nuremberg.",
  instagramLink: "https://www.instagram.com/coffeebayt.nuernberg",
  googleMapsLink: "https://maps.google.com/?cid=6234639516640862588",
  locationNote: "Halal certified · Nuremberg, Germany",
  copyright: "© 2025 Coffee Bayt",
};

export const WHATSAPP_LINK = "https://wa.me/491741535445";
