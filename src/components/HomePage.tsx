"use client";

import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HighlightsBar } from "@/components/HighlightsBar";
import { Menu } from "@/components/Menu";
import { MotionTeaser } from "@/components/MotionTeaser";
import { Reviews } from "@/components/Reviews";
import { VisitUs } from "@/components/VisitUs";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useSiteContent } from "@/lib/use-site-content";

export function HomePage() {
  const content = useSiteContent();

  return (
    <>
      <main className="bg-cream">
        <Hero content={content.hero} navLinks={content.navLinks} />
        <HighlightsBar items={content.highlights} />
        <MotionTeaser content={content.motionTeaser} exploreLabel={content.motionTeaser.exploreLabel} />
        <Menu
          categories={content.menuCategories}
          heading={content.menuSection.heading}
          kicker={content.menuSection.kicker}
          orderOnlineHref={content.menuPage.orderLink}
          orderOnlineLabel={content.menuPage.orderLinkLabel}
          nextCategoryLabel={content.menuSection.nextCategoryLabel}
          previousCategoryLabel={content.menuSection.previousCategoryLabel}
          summary={content.menuSection.summary}
          fullMenuLabel={content.menuSection.fullMenuLabel}
        />
        <About content={content.about} />
        <Reviews content={content.reviews} />
        <VisitUs
          addressLabel={content.visitUs.addressLabel}
          content={content.visitUs}
          mapTitle={content.visitUs.mapTitle}
          openingHoursLabel={content.visitUs.openingHoursLabel}
        />
      </main>
      <Footer content={content.footer} />
      <WhatsAppButton href={content.whatsapp.href} srLabel={content.whatsapp.srLabel} />
    </>
  );
}
