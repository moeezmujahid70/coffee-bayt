import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HighlightsBar } from "@/components/HighlightsBar";
import { Menu } from "@/components/Menu";
import { MotionTeaser } from "@/components/MotionTeaser";
import { Reviews } from "@/components/Reviews";
import { VisitUs } from "@/components/VisitUs";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  ABOUT_CONTENT,
  FOOTER_CONTENT,
  HERO_CONTENT,
  HIGHLIGHTS,
  MENU_CATEGORIES,
  MENU_PAGE_CONTENT,
  MOTION_TEASER_CONTENT,
  NAV_LINKS,
  REVIEWS_CONTENT,
  VISIT_US_CONTENT,
  WHATSAPP_LINK,
} from "@/lib/constants";

export default function Home() {
  return (
    <>
      <main className="bg-cream">
        <Hero content={HERO_CONTENT} navLinks={NAV_LINKS} />
        <HighlightsBar items={HIGHLIGHTS} />
        <MotionTeaser content={MOTION_TEASER_CONTENT} />
        <Menu
          categories={MENU_CATEGORIES}
          orderOnlineHref={MENU_PAGE_CONTENT.orderLink}
          orderOnlineLabel={MENU_PAGE_CONTENT.orderLinkLabel}
        />
        <About content={ABOUT_CONTENT} />
        <Reviews content={REVIEWS_CONTENT} />
        <VisitUs content={VISIT_US_CONTENT} />
      </main>
      <Footer content={FOOTER_CONTENT} />
      <WhatsAppButton href={WHATSAPP_LINK} />
    </>
  );
}
