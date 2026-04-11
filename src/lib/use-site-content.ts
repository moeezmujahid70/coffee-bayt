"use client";

import { useTranslation } from "react-i18next";
import type {
  AboutContent,
  FooterContent,
  HeroContent,
  HighlightItem,
  MenuCategory,
  MenuPageContent,
  MotionTeaserContent,
  NavLink,
  ReviewsContent,
  VisitUsContent,
} from "@/lib/constants";
import { defaultLanguage, type TranslationResource } from "@/lib/i18n/resources";

type SiteContent = {
  about: AboutContent;
  footer: FooterContent;
  hero: HeroContent;
  highlights: HighlightItem[];
  menuCategories: MenuCategory[];
  menuPage: MenuPageContent & {
    openPdfLabel: string;
    pdfFrameTitle: string;
    previewSummary: string;
  };
  menuSection: {
    fullMenuLabel: string;
    heading: string;
    kicker: string;
    nextCategoryLabel: string;
    previousCategoryLabel: string;
    summary: string;
  };
  motionTeaser: MotionTeaserContent & {
    exploreLabel: string;
  };
  navLinks: NavLink[];
  reviews: ReviewsContent;
  visitUs: VisitUsContent & {
    addressLabel: string;
    mapTitle: string;
    openingHoursLabel: string;
  };
  whatsapp: {
    href: string;
    srLabel: string;
  };
};

export function useSiteContent(): SiteContent {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language ?? defaultLanguage;
  const content =
    (i18n.getResourceBundle(language, "translation") as TranslationResource | undefined) ??
    (i18n.getResourceBundle(defaultLanguage, "translation") as TranslationResource);

  return {
    hero: {
      brandName: content.hero.brandName,
      eyebrow: content.hero.eyebrow,
      title: content.hero.title,
      description: content.hero.description,
      logo: {
        alt: content.hero.logoAlt,
        path: "/brand/logo-transparent.png",
      },
      primaryCta: { href: "#menu", label: content.hero.primaryCtaLabel },
      secondaryCta: { href: "#visit", label: content.hero.secondaryCtaLabel },
      tertiaryCta: {
        href: content.menuPage.orderLink,
        label: content.hero.tertiaryCtaLabel,
      },
      image: {
        alt: content.hero.heroImageAlt,
        path: "/photos/hero/hero.png",
        slot: "hero",
        replaceWith: content.hero.heroImageReplaceWith,
      },
    },
    navLinks: [
      { href: "#about", label: content.nav.about },
      { href: "#visit", label: content.nav.visit },
    ],
    highlights: [
      {
        icon: "badge-check",
        title: content.highlights.halal.title,
        description: content.highlights.halal.description,
      },
      {
        icon: "coffee",
        title: content.highlights.coffee.title,
        description: content.highlights.coffee.description,
      },
      {
        icon: "bagel",
        title: content.highlights.bagels.title,
        description: content.highlights.bagels.description,
      },
    ],
    motionTeaser: {
      eyebrow: content.motionTeaser.eyebrow,
      heading: content.motionTeaser.heading,
      summary: content.motionTeaser.summary,
      exploreLabel: content.motionTeaser.exploreLabel,
      clips: content.motionTeaser.clips.map((clip) => ({
        alt: clip.alt,
        path: clip.path,
      })),
    },
    menuSection: content.menuSection,
    menuCategories: content.menuCategories.map((category) => ({
      id: category.id,
      label: category.label,
      items: category.items.map((item) => ({
        name: item.name,
        description: item.description,
        image: {
          alt: item.image.alt,
          path: item.image.path,
          slot: item.image.slot,
          replaceWith: item.image.replaceWith,
        },
      })),
    })) as MenuCategory[],
    about: {
      ...content.about,
      body: [...content.about.body],
      gallery: content.about.gallery.map((image) => ({ ...image })),
    } as AboutContent,
    reviews: {
      ...content.reviews,
      items: content.reviews.items.map((item) => ({ ...item })),
    } as ReviewsContent,
    visitUs: {
      ...content.visitUs,
      addressLines: [...content.visitUs.addressLines],
      hours: content.visitUs.hours.map((entry) => ({ ...entry })),
    } as SiteContent["visitUs"],
    footer: { ...content.footer } as FooterContent,
    menuPage: {
      ...content.menuPage,
      backLink: { ...content.menuPage.backLink },
    } as SiteContent["menuPage"],
    whatsapp: content.whatsapp,
  };
}
