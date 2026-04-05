"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { HeroContent, NavLink } from "@/lib/constants";

type HeroProps = {
  content: HeroContent;
  navLinks: NavLink[];
};

export function Hero({ content, navLinks }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden" id="top">
      <div className="absolute inset-0">
        <Image
          src={content.image.path}
          alt={content.image.alt}
          data-instagram-slot={content.image.slot}
          data-replace-with={content.image.replaceWith}
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover"
        />
        <div className="absolute inset-0 bg-brown/55" />
        <div className="hero-fade absolute inset-0" />
      </div>

      <div className="section-shell relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 pt-4">
          <nav className="glass-panel flex items-center justify-between rounded-full px-5 py-3 sm:px-6">
            <a className="brand-logo-link" href="#top">
              <span className="brand-lockup">
                <Image
                  src={content.logo.path}
                  alt={content.logo.alt}
                  width={40}
                  height={40}
                  className="brand-logo-image"
                  priority
                />
                <span className="brand-wordmark">{content.brandName}</span>
              </span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a className="nav-link" href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
              <a className="button-primary px-5 py-2.5 text-sm" href={content.primaryCta.href}>
                {content.primaryCta.label}
              </a>
            </div>
            <a
              className="inline-flex rounded-full border border-soft bg-warm-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brown md:hidden"
              href="#menu"
            >
              Menu
            </a>
          </nav>
        </header>

        <div className="flex flex-1 items-center py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/14 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
              <MapPin className="h-4 w-4" />
              {content.eyebrow}
            </span>
            <h1 className="max-w-3xl text-5xl leading-tight text-white sm:text-7xl lg:text-8xl">
              {content.title}
            </h1>
            <p className="hero-description mt-6 max-w-2xl text-base leading-7 sm:text-xl sm:leading-8">
              {content.description.split("·").map((item, index, parts) => (
                <span className="hero-description-item" key={item.trim()}>
                  {item.trim()}
                  {index < parts.length - 1 ? (
                    <span aria-hidden="true" className="hero-description-separator">
                      {" "}
                      ·{" "}
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a className="button-primary" href={content.primaryCta.href}>
                {content.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a className="button-secondary button-secondary-light" href={content.secondaryCta.href}>
                {content.secondaryCta.label}
              </a>
              <a
                className="button-secondary button-secondary-light"
                href={content.tertiaryCta.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {content.tertiaryCta.label}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
