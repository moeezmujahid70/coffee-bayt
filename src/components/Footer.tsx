import Image from "next/image";
import { Camera, MapPinned } from "lucide-react";
import { FooterCoffeeAnimation } from "@/components/FooterCoffeeAnimation";
import { FooterContent } from "@/lib/constants";

type FooterProps = {
  content: FooterContent;
};

export function Footer({ content }: FooterProps) {
  return (
    <footer className="bg-brown py-12 text-white">
      <div className="section-shell footer-layout">
        <div className="footer-brand-block">
          <a className="brand-logo-link brand-logo-link-footer" href="#top">
            <span className="brand-lockup brand-lockup-footer">
              <Image
                src={content.logo.path}
                alt={content.logo.alt}
                width={44}
                height={44}
                className="brand-logo-image brand-logo-image-footer"
              />
              <span className="brand-wordmark brand-wordmark-footer">{content.title}</span>
            </span>
          </a>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/78">{content.tagline}</p>
          <p className="footer-note mt-4 text-xs uppercase tracking-widest">{content.locationNote}</p>
        </div>

        <div className="footer-accent-block">
          <FooterCoffeeAnimation />
        </div>

        <div className="footer-actions-block">
          <div className="flex items-center gap-4">
            <a
              aria-label={content.instagramAriaLabel ?? "Coffee Bayt on Instagram"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/82 hover:border-white/35 hover:text-white"
              href={content.instagramLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Camera className="h-5 w-5" />
            </a>
            <a
              aria-label={content.googleMapsAriaLabel ?? "Coffee Bayt on Google Maps"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/82 hover:border-white/35 hover:text-white"
              href={content.googleMapsLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MapPinned className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm text-white/62">{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
