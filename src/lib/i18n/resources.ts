export const supportedLanguages = ["en", "de"] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = "en";

export const languageStorageKey = "coffee-bayt-language";

export const languageLabels: Record<SupportedLanguage, string> = {
  en: "EN",
  de: "DE",
};

export const resources = {
  en: {
    translation: {
      seo: {
        title: "Coffee Bayt | Halal Bagels, Waffles & Specialty Coffee",
        description:
          "Coffee Bayt is a halal cafe in Nuremberg serving specialty coffee, fresh bagels, waffles, cakes, and a warm, welcoming atmosphere.",
        ogDescription:
          "Where every bite feels like home. Halal bagels, waffles, cakes, and specialty coffee in Nuremberg.",
        menuTitle: "Coffee Bayt | Full Menu",
        menuDescription:
          "Browse the curated Coffee Bayt menu online and download the full print menu PDF.",
      },
      hero: {
        brandName: "Coffee Bayt",
        logoAlt: "Coffee Bayt logo",
        eyebrow: "Coffee Bayt · Nuremberg",
        title: "Where Every Bite Feels Like Home",
        description:
          "The feel-good cafe in the city center\nBreakfast, waffles, homemade cakes and coffee",
        primaryCtaLabel: "View Menu",
        secondaryCtaLabel: "Find Us",
        tertiaryCtaLabel: "Order Online",
        heroImageAlt:
          "Coffee Bayt hero image with latte art, a bagel, and the Nuremberg wordmark.",
        heroImageReplaceWith:
          "A hero Instagram shot of the cafe atmosphere, ideally coffee, table styling, and warm lighting.",
      },
      nav: {
        about: "About",
        visit: "Visit",
      },
      languageSwitcher: {
        label: "Choose language",
      },
      highlights: {
        halal: {
          title: "Halal Certified",
          description:
            "Prepared with care and halal-friendly ingredients throughout the menu.",
        },
        coffee: {
          title: "Specialty Coffee",
          description:
            "Machhörndl Roastery beans brewed for silky espresso and balanced filter coffee.",
        },
        bagels: {
          title: "Fresh Bagels Daily",
          description:
            "Our signature bagels are built for brunch, comfort, and generous fillings.",
        },
      },
      motionTeaser: {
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
        exploreLabel: "Explore the menu",
      },
      menuSection: {
        kicker: "Our curation",
        heading: "A menu designed for lingering.",
        summary:
          "The layout follows the Stitch reference: generous cards, editorial spacing, and food-first imagery that can later be replaced slot by slot.",
        fullMenuLabel: "See full menu",
        previousCategoryLabel: "Show previous menu category",
        nextCategoryLabel: "Show next menu category",
      },
      menuCategories: [
        {
          id: "bagels",
          label: "Bagels",
          items: [
            {
              name: "Istanbul Bagel",
              description:
                "Loaded with savoury Turkish-inspired layers and a satisfying toasted finish.",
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
              description:
                "Creamy avocado, crisp greens, and a bright finish for an easy favourite.",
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
              description:
                "A brunch-forward bagel built around crisp greens, fresh tomato, and a clean toasted bite.",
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
              name: "Bayt's Waffle",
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
              description:
                "Chocolate-forward, indulgent, and built for weekend cravings.",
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
              description:
                "A lighter fruit-led plate finished with powdered sugar and a soft weekend feel.",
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
              description:
                "Refreshing, creamy, and one of the most photographed drinks in the house.",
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
              description:
                "Smooth, balanced, and designed for guests who want something mellow and vibrant.",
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
              description:
                "Silky milk texture and a coffee-first finish built around Coffee Bayt's specialty beans.",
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
              description:
                "Soft layers with a polished finish that pairs naturally with espresso.",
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
              description:
                "Creamy, smooth, and finished with a fruit-forward top layer.",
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
              description:
                "Rich, soft, and ideal next to an afternoon coffee when you want something deeper and denser.",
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
      ],
      about: {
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
      },
      reviews: {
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
      },
      visitUs: {
        eyebrow: "Visit us",
        heading: "Find Coffee Bayt in the centre of Nuremberg.",
        summary:
          "Easy to reach for a daytime coffee stop, a weekend brunch plan, or a quick reset between errands in the city.",
        openingHoursLabel: "Opening Hours",
        addressLabel: "Address",
        hours: [
          {
            days: "Monday – Saturday",
            hours: "10:00 – 18:00",
          },
          {
            days: "Sunday",
            hours: "11:00 – 17:30",
          },
        ],
        addressLines: ["Karl-Grillenberger-Str. 40", "90402 Nürnberg", "Germany"],
        directions: {
          href: "https://maps.google.com/?cid=6234639516640862588",
          label: "Get Directions",
        },
        mapEmbedUrl:
          "https://www.google.com/maps?q=Karl-Grillenberger-Str.%2040,%2090402%20N%C3%BCrnberg&output=embed",
        mapTitle: "Coffee Bayt on Google Maps",
      },
      footer: {
        title: "Coffee Bayt",
        logo: {
          alt: "Coffee Bayt logo",
          path: "/brand/logo-transparent.png",
        },
        tagline:
          "Handcrafted specialty coffee, halal brunch favourites, and a softer pace in central Nuremberg.",
        instagramLink: "https://www.instagram.com/coffeebayt.nuernberg",
        googleMapsLink: "https://maps.google.com/?cid=6234639516640862588",
        instagramAriaLabel: "Coffee Bayt on Instagram",
        googleMapsAriaLabel: "Coffee Bayt on Google Maps",
        locationNote: "Halal certified · Nuremberg, Germany",
        copyright: "© 2025 Coffee Bayt",
      },
      menuPage: {
        backLink: {
          href: "/",
          label: "Back to homepage",
        },
        eyebrow: "Full menu",
        heading: "Browse the full Coffee Bayt menu in one dedicated place.",
        summary:
          "Use the curated sections for a quick scan, then open or download the full print menu below for the complete offering.",
        previewHeading: "Curated highlights",
        previewSummary:
          "A quick scan of signature categories before the full print menu below.",
        orderLink:
          "https://wolt.com/de/deu/nuremberg/restaurant/coffee-bayt-nuerenberg?utm_source=googlemapreserved&utm_campaign=coffee-bayt-nuerenberg&utm_content=663914ca0159cf311b346bc2&rwg_token=AFd1xnHsBtGZ6cvrpd5FUnb_AloDweptXOkFa6Le98rm0FDXT437VhFpblbpMeMXVX0fCxShm7ZOrsKfYh60akCpfhxN9uNHOw%3D%3D",
        orderLinkLabel: "Order online via Wolt",
        pdfLinkLabel: "Download full menu PDF",
        pdfEmbedLink: "/documents/coffee-bayt-full-menu.pdf#view=FitH",
        downloadLink: "/documents/coffee-bayt-full-menu.pdf",
        openPdfLabel: "Open PDF in new tab",
        pdfFrameTitle: "Coffee Bayt full menu PDF",
      },
      whatsapp: {
        href: "https://wa.me/491741535445",
        srLabel: "Message Coffee Bayt on WhatsApp",
      },
    },
  },
  de: {
    translation: {
      seo: {
        title: "Coffee Bayt | Halal Bagels, Waffeln & Specialty Coffee",
        description:
          "Coffee Bayt ist ein Halal-Cafe in Nürnberg mit Specialty Coffee, frischen Bagels, Waffeln, Kuchen und einer warmen, einladenden Atmosphäre.",
        ogDescription:
          "Wo sich jeder Bissen wie Zuhause anfühlt. Halal Bagels, Waffeln, Kuchen und Specialty Coffee in Nürnberg.",
        menuTitle: "Coffee Bayt | Komplette Speisekarte",
        menuDescription:
          "Entdecke die kuratierte Coffee Bayt Speisekarte online und lade die vollständige PDF herunter.",
      },
      hero: {
        brandName: "Coffee Bayt",
        logoAlt: "Coffee Bayt Logo",
        eyebrow: "Coffee Bayt · Nürnberg",
        title: "Wo sich jeder Bissen wie Zuhause anfühlt",
        description:
          "Das Wohlfühl-Café in der Innenstadt\nFrühstück, Waffeln, hausgemachte Kuchen und Kaffee",
        primaryCtaLabel: "Speisekarte ansehen",
        secondaryCtaLabel: "Anfahrt",
        tertiaryCtaLabel: "Online bestellen",
        heroImageAlt:
          "Hero-Bild von Coffee Bayt mit Latte Art, Bagel und Nürnberg-Schriftzug.",
        heroImageReplaceWith:
          "Ein hero-taugliches Instagram-Foto der Cafe-Atmosphäre, idealerweise mit Kaffee, Tisch-Styling und warmem Licht.",
      },
      nav: {
        about: "Über uns",
        visit: "Besuch",
      },
      languageSwitcher: {
        label: "Sprache auswählen",
      },
      highlights: {
        halal: {
          title: "Halal zertifiziert",
          description:
            "Mit Sorgfalt zubereitet und durchgehend mit halal-freundlichen Zutaten auf der ganzen Karte.",
        },
        coffee: {
          title: "Specialty Coffee",
          description:
            "Bohnen der Machhörndl Rösterei, gebrüht für seidigen Espresso und ausgewogenen Filterkaffee.",
        },
        bagels: {
          title: "Täglich frische Bagels",
          description:
            "Unsere Signature-Bagels sind gemacht für Brunch, Komfort und großzügige Füllungen.",
        },
      },
      motionTeaser: {
        eyebrow: "Ein kurzer Blick hinein",
        heading: "Kaffee, Textur und das Tempo des Raums, bevor du bestellst.",
        summary:
          "Ein paar Momente aus Coffee Bayt, die Atmosphäre und Speisekarte miteinander verbinden.",
        clips: [
          {
            alt: "Kurzer Atmosphären-Clip von Coffee Bayt auf Instagram.",
            path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1653478324_2845903718432858209_23088524396_1.mp4",
          },
          {
            alt: "Kurzer Produkt- und Cafe-Clip von Coffee Bayt auf Instagram.",
            path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1683806606_3100316826835203030_23088524396_1.mp4",
          },
          {
            alt: "Kurzer Lifestyle-Clip von Coffee Bayt auf Instagram.",
            path: "/photos/coffeebayt.nuernberg/coffeebayt.nuernberg_1696510916_3206887339082471940_23088524396_1.mp4",
          },
        ],
        exploreLabel: "Zur Speisekarte",
      },
      menuSection: {
        kicker: "Unsere Auswahl",
        heading: "Eine Speisekarte zum Verweilen.",
        summary:
          "Das Layout folgt der Stitch-Referenz: großzügige Karten, editoriale Abstände und bildstarke Food-Fotografie, die sich später Slot für Slot austauschen lässt.",
        fullMenuLabel: "Ganze Speisekarte ansehen",
        previousCategoryLabel: "Vorherige Kategorie anzeigen",
        nextCategoryLabel: "Nächste Kategorie anzeigen",
      },
      menuCategories: [
        {
          id: "bagels",
          label: "Bagels",
          items: [
            {
              name: "Istanbul Bagel",
              description:
                "Gefüllt mit herzhaften türkisch inspirierten Schichten und einem rundum zufriedenstellenden Toast-Finish.",
              image: {
                alt: "Draufsicht auf drei Coffee Bayt Bagels auf Pergamentpapier.",
                path: "/photos/menu/bagel-istanbul.jpg",
                slot: "bagel-istanbul",
                replaceWith:
                  "Ein Instagram-Foto des Istanbul Bagels, idealerweise als Close-up mit sichtbarer Füllung.",
              },
            },
            {
              name: "Avocado Bagel",
              description:
                "Cremige Avocado, knackiges Grün und ein frischer Abschluss für einen unkomplizierten Favoriten.",
              image: {
                alt: "Bunt angerichteter Brunch-Teller mit Avocado bei Coffee Bayt.",
                path: "/photos/menu/bagel-avocado.jpg",
                slot: "bagel-avocado",
                replaceWith:
                  "Ein Instagram-Foto des Avocado Bagels mit sichtbarer Avocado-Textur und Toppings.",
              },
            },
            {
              name: "Bayt Classic Bagel",
              description:
                "Ein brunch-orientierter Bagel mit knackigem Grün, frischer Tomate und sauber geröstetem Biss.",
              image: {
                alt: "Draufsicht auf drei Coffee Bayt Bagels auf Pergamentpapier.",
                path: "/photos/menu/bagel-istanbul.jpg",
                slot: "bagel-istanbul",
                replaceWith:
                  "Ein Instagram-Foto eines klassischen Coffee Bayt Bagels mit sichtbaren Schichten und warmem Tageslicht.",
              },
            },
          ],
        },
        {
          id: "waffles",
          label: "Waffeln",
          items: [
            {
              name: "Bayt's Waffle",
              description:
                "Goldbraun, fluffig und perfekt vollendet für einen gemütlichen Brunch-Teller.",
              image: {
                alt: "Draufsicht auf einen Coffee Bayt Brunch-Aufstrich mit Waffeln, Kuchen und Bagels.",
                path: "/photos/menu/waffle-bayts.jpg",
                slot: "waffle-bayts",
                replaceWith:
                  "Ein Instagram-Foto von Bayt's Waffle, angerichtet mit Toppings und warmem Cafe-Styling.",
              },
            },
            {
              name: "Chocy Island",
              description:
                "Schokoladig, indulgent und gemacht für Wochenend-Gelüste.",
              image: {
                alt: "Platzhalterbild für die Chocy Island Waffel.",
                path: "/photos/menu/waffle-chocy.jpg",
                slot: "waffle-chocy",
                replaceWith:
                  "Ein Instagram-Foto der Chocy Island Waffel mit sichtbarer Schokosauce oder Toppings.",
              },
            },
            {
              name: "Strawberry Brunch Waffle",
              description:
                "Eine leichtere, fruchtige Variante mit Puderzucker und sanftem Wochenendgefühl.",
              image: {
                alt: "Draufsicht auf einen Coffee Bayt Brunch-Aufstrich mit Waffeln und Kuchen.",
                path: "/photos/menu/waffle-bayts.jpg",
                slot: "waffle-bayts",
                replaceWith:
                  "Ein Instagram-Foto einer fruchtigen Waffel mit Erdbeer-Details und stilvoll angerichtetem Teller.",
              },
            },
          ],
        },
        {
          id: "drinks",
          label: "Getränke",
          items: [
            {
              name: "Iced Strawberry Matcha",
              description:
                "Erfrischend, cremig und eines der meistfotografierten Getränke im Haus.",
              image: {
                alt: "Platzhalterbild für das Iced Strawberry Matcha Getränk.",
                path: "/photos/menu/drink-matcha.jpg",
                slot: "drink-matcha",
                replaceWith:
                  "Ein Instagram-Foto des Iced Strawberry Matcha mit Farbverlauf und gebrandetem Tisch-Styling.",
              },
            },
            {
              name: "Matcha Latte",
              description:
                "Sanft, ausgewogen und gemacht für Gäste, die etwas Ruhiges und zugleich Lebendiges möchten.",
              image: {
                alt: "Platzhalterbild für die Matcha Latte Karte.",
                path: "/photos/menu/drink-matcha.jpg",
                slot: "drink-matcha",
                replaceWith:
                  "Ein Instagram-Foto eines Matcha Latte, idealerweise klar inszeniert mit Keramik oder Glas.",
              },
            },
            {
              name: "House Cappuccino",
              description:
                "Seidige Milchtextur und ein kaffeebetonter Abschluss rund um die Specialty Beans von Coffee Bayt.",
              image: {
                alt: "Platzhalterbild für die House Cappuccino Karte.",
                path: "/photos/menu/drink-matcha.jpg",
                slot: "drink-matcha",
                replaceWith:
                  "Ein Instagram-Foto eines Cappuccinos oder Latte-Art-Moments von Coffee Bayt.",
              },
            },
          ],
        },
        {
          id: "cakes",
          label: "Kuchen",
          items: [
            {
              name: "Red Velvet Slice",
              description:
                "Zarte Schichten mit elegantem Finish, die natürlich zu Espresso passen.",
              image: {
                alt: "Platzhalterbild für das Red Velvet Kuchenstück.",
                path: "/photos/menu/cake-redvelvet.jpg",
                slot: "cake-redvelvet",
                replaceWith:
                  "Ein Instagram-Foto des Red Velvet Kuchenstücks mit sichtbarem Frosting und Teller-Styling.",
              },
            },
            {
              name: "Blueberry Cheesecake",
              description:
                "Cremig, weich und mit fruchtigem Topping abgeschlossen.",
              image: {
                alt: "Platzhalterbild für das Blueberry Cheesecake Stück.",
                path: "/photos/menu/cake-blueberry.jpg",
                slot: "cake-blueberry",
                replaceWith:
                  "Ein Instagram-Foto des Blueberry Cheesecake mit klar sichtbarer Topping-Textur.",
              },
            },
            {
              name: "Chocolate Cake Slice",
              description:
                "Kräftig, weich und ideal zum Nachmittagskaffee, wenn du etwas Tieferes und Dichteres willst.",
              image: {
                alt: "Platzhalterbild für das Schokoladenkuchenstück.",
                path: "/photos/menu/cake-redvelvet.jpg",
                slot: "cake-redvelvet",
                replaceWith:
                  "Ein Instagram-Foto eines Schokoladenkuchenstücks mit glänzendem Finish oder angerichtetem Detail.",
              },
            },
          ],
        },
      ],
      about: {
        eyebrow: "Ein modernes Erbstück in Nürnberg",
        heading: "Familiengeführt, warm in den Tönen und gemacht, damit man gern etwas länger bleibt.",
        body: [
          "Coffee Bayt verbindet Specialty Coffee, Halal Comfort Food und ein Willkommensgefühl, das schon mit dem ersten Schluck spürbar wird.",
          "Von Bohnen der Machhörndl Rösterei bis zu Brunch-Favoriten, die ebenso fotogen wie lecker sind, verbindet das Cafe einen gepflegten Look mit einer entspannten, vertrauten Atmosphäre.",
        ],
        teaserTitle: "Folge den neuesten Drops auf Instagram",
        teaserDescription:
          "Jeder Slot unten ist direkt mit einem austauschbaren Instagram-Bild verknüpft. Ein späteres Update ist damit eher ein Bildwechsel als ein Redesign.",
        button: {
          href: "https://www.instagram.com/coffeebayt.nuernberg",
          label: "Folge uns auf Instagram",
        },
        gallery: [
          {
            alt: "Weite Innenansicht von Coffee Bayt mit Gemeinschaftssitzplätzen und warmen Pendelleuchten.",
            path: "/photos/interior/interior-1.jpg",
            slot: "interior-1",
            replaceWith:
              "Ein Instagram-Foto des Cafe-Innenraums mit Sitzplätzen, Wärme oder Blick auf den Counter.",
          },
          {
            alt: "Gestylte Sitzecke bei Coffee Bayt mit Regalen, Stühlen und weichem Tageslicht.",
            path: "/photos/interior/interior-2.jpg",
            slot: "interior-2",
            replaceWith:
              "Ein zweites Instagram-Foto, das entweder den Innenraum, das Team in Aktion oder einen stilisierten Produktmoment zeigt.",
          },
        ],
      },
      reviews: {
        eyebrow: "Von Nürnbergern geliebt",
        heading: "4,8 / 5 aus 656 Google-Bewertungen",
        summary:
          "Echtes Kundenfeedback hebt immer wieder den herzlichen Service, starken Matcha und Kaffee sowie Bagels und Waffeln hervor, für die man gern zurückkommt.",
        buttonLabel: "Alle Bewertungen lesen",
        buttonLink: "https://maps.google.com/?cid=6234639516640862588",
        items: [
          {
            author: "Valeria",
            role: "Tripadvisor · Mai 2024",
            image:
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80",
            quote:
              "Wir sind zweimal zurückgekommen, weil wir uns in stullen Avola verliebt haben. Sehr freundliches Personal, frische Produkte und eine ruhige, intime Location.",
          },
          {
            author: "Rita Vitagliano",
            role: "Tripadvisor · Jan 2024",
            image:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
            quote:
              "Der beste Kaffee und Matcha der Stadt, und die Menschen dort sind immer freundlich, hilfsbereit und aufmerksam.",
          },
          {
            author: "Mike",
            role: "Tripadvisor · Mai 2023",
            image:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
            quote:
              "Der Avocada Bagel, der Salami Bagel und die Bayts Favorit Waffle waren fantastisch, und der Blueberry Cheesecake hat das Frühstück noch besser gemacht.",
          },
          {
            author: "Werner V",
            role: "Tripadvisor · Mai 2025",
            image:
              "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
            quote:
              "Hier habe ich den zweitbesten Cappuccino außerhalb Italiens getrunken, und der Besitzer war sehr freundlich und aufmerksam.",
          },
          {
            author: "Birkan K",
            role: "Tripadvisor · Nov 2024",
            image:
              "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&q=80",
            quote:
              "Ich liebe die Atmosphäre, ich liebe alles, was angeboten wird, und ich fühle mich wie in meinem Wohnzimmer.",
          },
          {
            author: "enrico",
            role: "Tripadvisor · Nov 2025",
            image:
              "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=160&q=80",
            quote:
              "Tolle Produkte und tolle Drinks, dazu freundliche und kompetente Beratung sowie herzlicher und charmanter Service.",
          },
        ],
      },
      visitUs: {
        eyebrow: "Besuch uns",
        heading: "Finde Coffee Bayt im Zentrum von Nürnberg.",
        summary:
          "Leicht erreichbar für einen Kaffee tagsüber, einen Wochenend-Brunch oder eine kurze Pause zwischen Erledigungen in der Stadt.",
        openingHoursLabel: "Öffnungszeiten",
        addressLabel: "Adresse",
        hours: [
          {
            days: "Montag – Samstag",
            hours: "10:00 – 18:00",
          },
          {
            days: "Sonntag",
            hours: "11:00 – 17:30",
          },
        ],
        addressLines: ["Karl-Grillenberger-Str. 40", "90402 Nürnberg", "Deutschland"],
        directions: {
          href: "https://maps.google.com/?cid=6234639516640862588",
          label: "Route planen",
        },
        mapEmbedUrl:
          "https://www.google.com/maps?q=Karl-Grillenberger-Str.%2040,%2090402%20N%C3%BCrnberg&output=embed",
        mapTitle: "Coffee Bayt auf Google Maps",
      },
      footer: {
        title: "Coffee Bayt",
        logo: {
          alt: "Coffee Bayt Logo",
          path: "/brand/logo-transparent.png",
        },
        tagline:
          "Handgemachter Specialty Coffee, Halal-Brunch-Favoriten und ein ruhigeres Tempo mitten in Nürnberg.",
        instagramLink: "https://www.instagram.com/coffeebayt.nuernberg",
        googleMapsLink: "https://maps.google.com/?cid=6234639516640862588",
        instagramAriaLabel: "Coffee Bayt auf Instagram",
        googleMapsAriaLabel: "Coffee Bayt auf Google Maps",
        locationNote: "Halal zertifiziert · Nürnberg, Deutschland",
        copyright: "© 2025 Coffee Bayt",
      },
      menuPage: {
        backLink: {
          href: "/",
          label: "Zur Startseite",
        },
        eyebrow: "Komplette Speisekarte",
        heading: "Entdecke die gesamte Coffee Bayt Speisekarte an einem Ort.",
        summary:
          "Nutze die kuratierte Vorschau für einen schnellen Überblick und öffne oder lade darunter die vollständige Print-Speisekarte herunter.",
        previewHeading: "Kuratiertes Highlight",
        previewSummary:
          "Ein schneller Blick auf Signature-Kategorien, bevor unten die komplette Print-Speisekarte folgt.",
        orderLink:
          "https://wolt.com/de/deu/nuremberg/restaurant/coffee-bayt-nuerenberg?utm_source=googlemapreserved&utm_campaign=coffee-bayt-nuerenberg&utm_content=663914ca0159cf311b346bc2&rwg_token=AFd1xnHsBtGZ6cvrpd5FUnb_AloDweptXOkFa6Le98rm0FDXT437VhFpblbpMeMXVX0fCxShm7ZOrsKfYh60akCpfhxN9uNHOw%3D%3D",
        orderLinkLabel: "Online über Wolt bestellen",
        pdfLinkLabel: "Komplette Speisekarte als PDF herunterladen",
        pdfEmbedLink: "/documents/coffee-bayt-full-menu.pdf#view=FitH",
        downloadLink: "/documents/coffee-bayt-full-menu.pdf",
        openPdfLabel: "PDF in neuem Tab öffnen",
        pdfFrameTitle: "Coffee Bayt komplette Speisekarte als PDF",
      },
      whatsapp: {
        href: "https://wa.me/491741535445",
        srLabel: "Coffee Bayt auf WhatsApp schreiben",
      },
    },
  },
} as const;

export type TranslationResource = (typeof resources)[typeof defaultLanguage]["translation"];
