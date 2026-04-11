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
  path: string;
  replaceWith: string;
  slot: ImageSlot;
};

export type LogoAsset = {
  alt: string;
  path: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export type HeroContent = {
  brandName: string;
  eyebrow: string;
  title: string;
  description: string;
  logo: LogoAsset;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  tertiaryCta: NavLink;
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
  orderLink: string;
  orderLinkLabel: string;
  pdfEmbedLink: string;
  pdfLinkLabel: string;
  previewHeading: string;
  summary: string;
};

export type VideoClip = {
  alt: string;
  path: string;
};

export type MotionTeaserContent = {
  eyebrow: string;
  heading: string;
  summary: string;
  clips: VideoClip[];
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
  googleMapsAriaLabel?: string;
  instagramLink: string;
  instagramAriaLabel?: string;
  logo: LogoAsset;
  tagline: string;
  title: string;
  locationNote: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
];

export const HERO_CONTENT: HeroContent = {
  brandName: "Coffee Bayt",
  eyebrow: "Coffee Bayt · Nuremberg",
  title: "Where Every Bite Feels Like Home",
  description: "Halal · Bagels · Waffles · Specialty Coffee · Nuremberg",
  logo: {
    alt: "Coffee Bayt logo",
    path: "/brand/logo-transparent.png",
  },
  primaryCta: { href: "#menu", label: "View Menu" },
  secondaryCta: { href: "#visit", label: "Find Us" },
  tertiaryCta: {
    href: "https://wolt.com/de/deu/nuremberg/restaurant/coffee-bayt-nuerenberg?utm_source=googlemapreserved&utm_campaign=coffee-bayt-nuerenberg&utm_content=663914ca0159cf311b346bc2&rwg_token=AFd1xnHsBtGZ6cvrpd5FUnb_AloDweptXOkFa6Le98rm0FDXT437VhFpblbpMeMXVX0fCxShm7ZOrsKfYh60akCpfhxN9uNHOw%3D%3D",
    label: "Order Online",
  },
  image: {
    alt: "Coffee Bayt hero image with latte art, a bagel, and the Nuremberg wordmark.",
    path: "/photos/hero/hero.png",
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

export const MOTION_TEASER_CONTENT: MotionTeaserContent = {
  eyebrow: "A quick look inside",
  heading: "Coffee, texture, and the pace of the room before you order.",
  summary:
    "A few moments from Coffee Bayt to bridge the atmosphere and the menu.",
  clips: [
    {
      alt: "A short Coffee Bayt atmosphere clip from Instagram.",
      path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1653478324_2845903718432858209_23088524396_1.mp4",
    },
    {
      alt: "A short Coffee Bayt product and cafe clip from Instagram.",
      path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1683806606_3100316826835203030_23088524396_1.mp4",
    },
    {
      alt: "A short Coffee Bayt lifestyle clip from Instagram.",
      path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1696510916_3206887339082471940_23088524396_1.mp4",
    },
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "bagels",
    label: "Bagels",
    items: [
      {
        name: "Istanbul Bagel",
        description: "Loaded with savoury Turkish-inspired layers and a satisfying toasted finish.",
        image: {
          alt: "An overhead photo of three Coffee Bayt bagels on parchment paper.",
          path: "/photos/menu/bagel-istanbul.jpg",
          slot: "bagel-istanbul",
          replaceWith:
            "An Instagram photo of the Istanbul bagel, ideally plated close-up with visible fillings.",
        },
      },
      {
        name: "Avocado Bagel",
        description: "Creamy avocado, crisp greens, and a bright finish for an easy favourite.",
        image: {
          alt: "A colorful avocado-topped brunch plate at Coffee Bayt.",
          path: "/photos/menu/bagel-avocado.jpg",
          slot: "bagel-avocado",
          replaceWith:
            "An Instagram photo of the avocado bagel with fresh avocado texture and toppings visible.",
        },
      },
      {
        name: "Bayt Classic Bagel",
        description: "A brunch-forward bagel built around crisp greens, fresh tomato, and a clean toasted bite.",
        image: {
          alt: "An overhead photo of three Coffee Bayt bagels on parchment paper.",
          path: "/photos/menu/bagel-istanbul.jpg",
          slot: "bagel-istanbul",
          replaceWith:
            "An Instagram photo of a classic Coffee Bayt bagel with visible layers and warm natural light.",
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
          alt: "An overhead Coffee Bayt brunch spread with waffle, cake, and bagel plates.",
          path: "/photos/menu/waffle-bayts.jpg",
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
          path: "/photos/menu/waffle-chocy.jpg",
          slot: "waffle-chocy",
          replaceWith:
            "An Instagram photo of the Chocy Island waffle with visible chocolate sauce or toppings.",
        },
      },
      {
        name: "Strawberry Brunch Waffle",
        description: "A lighter fruit-led plate finished with powdered sugar and a soft weekend feel.",
        image: {
          alt: "An overhead Coffee Bayt brunch spread with waffle and cake plates.",
          path: "/photos/menu/waffle-bayts.jpg",
          slot: "waffle-bayts",
          replaceWith:
            "An Instagram photo of a fruit-topped waffle with strawberry detail and a styled plate.",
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
          path: "/photos/menu/drink-matcha.jpg",
          slot: "drink-matcha",
          replaceWith:
            "An Instagram photo of the iced strawberry matcha with layered color and branded table styling.",
        },
      },
      {
        name: "Matcha Latte",
        description: "Smooth, balanced, and designed for guests who want something mellow and vibrant.",
        image: {
          alt: "A placeholder image for the matcha latte card.",
          path: "/photos/menu/drink-matcha.jpg",
          slot: "drink-matcha",
          replaceWith:
            "An Instagram photo of a matcha latte, ideally cleanly styled with ceramic ware or glass.",
        },
      },
      {
        name: "House Cappuccino",
        description: "Silky milk texture and a coffee-first finish built around Coffee Bayt's specialty beans.",
        image: {
          alt: "A placeholder image for the house cappuccino card.",
          path: "/photos/menu/drink-matcha.jpg",
          slot: "drink-matcha",
          replaceWith:
            "An Instagram photo of a cappuccino or latte art moment from Coffee Bayt.",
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
          path: "/photos/menu/cake-redvelvet.jpg",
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
          path: "/photos/menu/cake-blueberry.jpg",
          slot: "cake-blueberry",
          replaceWith:
            "An Instagram photo of the blueberry cheesecake with topping texture clearly visible.",
        },
      },
      {
        name: "Chocolate Cake Slice",
        description: "Rich, soft, and ideal next to an afternoon coffee when you want something deeper and denser.",
        image: {
          alt: "A placeholder image for the chocolate cake slice.",
          path: "/photos/menu/cake-redvelvet.jpg",
          slot: "cake-redvelvet",
          replaceWith:
            "An Instagram photo of a chocolate cake slice with a glossy finish or plated detail.",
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
  orderLink:
    "https://wolt.com/de/deu/nuremberg/restaurant/coffee-bayt-nuerenberg?utm_source=googlemapreserved&utm_campaign=coffee-bayt-nuerenberg&utm_content=663914ca0159cf311b346bc2&rwg_token=AFd1xnHsBtGZ6cvrpd5FUnb_AloDweptXOkFa6Le98rm0FDXT437VhFpblbpMeMXVX0fCxShm7ZOrsKfYh60akCpfhxN9uNHOw%3D%3D",
  orderLinkLabel: "Order online via Wolt",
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
      alt: "A wide interior view of Coffee Bayt with communal seating and warm pendant lights.",
      path: "/photos/interior/interior-1.jpg",
      slot: "interior-1",
      replaceWith:
        "An Instagram photo of the cafe interior showing seating, warmth, or the service counter.",
    },
    {
      alt: "A styled Coffee Bayt seating corner with shelves, chairs, and soft daylight.",
      path: "/photos/interior/interior-2.jpg",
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
  logo: {
    alt: "Coffee Bayt logo",
    path: "/brand/logo-transparent.png",
  },
  tagline:
    "Handcrafted specialty coffee, halal brunch favourites, and a softer pace in central Nuremberg.",
  instagramLink: "https://www.instagram.com/coffeebayt.nuernberg",
  googleMapsLink: "https://maps.google.com/?cid=6234639516640862588",
  locationNote: "Halal certified · Nuremberg, Germany",
  copyright: "© 2025 Coffee Bayt",
};

export const WHATSAPP_LINK = "https://wa.me/491741535445";
