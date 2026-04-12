"use client";

import { useMemo } from "react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { DotLottieCanvas } from "@/components/DotLottieCanvas";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { HeroContent, NavLink } from "@/lib/constants";

type HeroProps = {
  content: HeroContent;
  navLinks: NavLink[];
};

export function Hero({ content, navLinks }: HeroProps) {
  const eyebrowParts = useMemo(
    () => content.eyebrow.split("·").map((part) => part.trim()).filter(Boolean),
    [content.eyebrow],
  );
  const descriptionLines = useMemo(
    () =>
      content.description
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    [content.description],
  );
  const featuredOfferings = descriptionLines[1] ?? "";
  const offeringPills = useMemo(
    () =>
      featuredOfferings
        .split(",")
        .flatMap((segment) => segment.split(/\band\b/i))
        .map((item) => item.trim())
        .filter(Boolean),
    [featuredOfferings],
  );

  const titleParts = useMemo(() => {
    const lastSpaceIndex = content.title.lastIndexOf(" ");

    if (lastSpaceIndex === -1) {
      return { leading: content.title, emphasized: "" };
    }

    return {
      leading: content.title.slice(0, lastSpaceIndex),
      emphasized: content.title.slice(lastSpaceIndex + 1),
    };
  }, [content.title]);

  return (
    <section className="relative overflow-hidden bg-[#d8b08a]" id="top">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(255, 239, 213, 0.82), transparent 34%), radial-gradient(circle at 75% 50%, rgba(255, 214, 153, 0.28), transparent 18%), radial-gradient(circle at bottom left, rgba(196, 98, 45, 0.16), transparent 30%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(245, 224, 201, 0.72) 0%, rgba(211, 162, 122, 0.74) 100%)",
          }}
        />
      </div>

      <div className="section-shell relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 pt-3 sm:pt-4">
          <nav className="flex items-center justify-between gap-3 rounded-full border border-[#7a4c29]/12 bg-[#fff7ef]/42 px-3 py-2.5 shadow-[0_12px_30px_rgba(84,48,20,0.10)] backdrop-blur sm:px-6 sm:py-3">
            <a className="brand-logo-link" href="#top">
              <span className="brand-lockup">
                <Image
                  src={content.logo.path}
                  alt={content.logo.alt}
                  width={40}
                  height={40}
                  className="brand-logo-image border border-[#7a4c29]/10 bg-white/25"
                  priority
                />
                <span className="font-heading text-[0.98rem] leading-none tracking-[-0.02em] text-[#4a2813] sm:text-[1.2rem]">
                  {content.brandName}
                </span>
              </span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  className="text-xs font-semibold uppercase tracking-widest text-[#6d4326]/72 hover:text-[#4a2813]"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </a>
              ))}
              <LanguageSwitcher />
            </div>
            <div className="md:hidden">
              <LanguageSwitcher />
            </div>
          </nav>
        </header>

        <div className="hero-solid-grid flex flex-1 items-center py-6 sm:py-14">
          <div className="hero-copy-wrap max-w-[22rem] sm:max-w-xl">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7a4c29]/14 bg-[#fff7ef]/44 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[#6d4326]/80 backdrop-blur sm:mb-5 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.22em]"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
            >
              <MapPin className="h-3.5 w-3.5 text-[#b87038]" />
              <span>{eyebrowParts.join(" · ")}</span>
            </motion.div>

            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="max-w-full text-[clamp(2.65rem,13vw,4.45rem)] leading-[0.9] tracking-[-0.04em] text-[#fff8f0] sm:max-w-xl sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.65, duration: 0.8, ease: "easeOut" }}
            >
              {titleParts.leading}{" "}
              {titleParts.emphasized ? (
                <em className="not-italic text-[#e6a93d]">
                  {titleParts.emphasized}
                </em>
              ) : null}
            </motion.h1>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 max-w-full sm:mt-6 sm:max-w-xl"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.8, duration: 0.75, ease: "easeOut" }}
            >
              {descriptionLines[0] ? (
                <p className="text-[0.98rem] leading-7 text-[#5a341b]/82 sm:text-[1.05rem]">
                  {descriptionLines[0]}
                </p>
              ) : null}
              {featuredOfferings ? (
                <div className="mt-3 flex max-w-full flex-wrap gap-2 sm:mt-4 sm:max-w-none sm:gap-3">
                  {offeringPills.map((item) => (
                    <span
                      className="inline-flex rounded-full border border-[#7a4c29]/14 bg-[#fff7ef]/44 px-2.5 py-1 text-[0.76rem] font-medium text-[#6d4326]/88 shadow-[0_10px_28px_rgba(109,67,38,0.08)] backdrop-blur sm:px-3.5 sm:py-1.5 sm:text-[0.92rem]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-3"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.95, duration: 0.7, ease: "easeOut" }}
            >
              <a className="button-primary hero-cta" href={content.primaryCta.href}>
                {content.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a className="button-secondary button-secondary-light hero-cta" href={content.secondaryCta.href}>
                {content.secondaryCta.label}
              </a>
              <a
                className="button-secondary button-secondary-light hero-cta"
                href={content.tertiaryCta.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {content.tertiaryCta.label}
              </a>
            </motion.div>

            <motion.a
              animate={{ opacity: [0.72, 1, 0.72], y: [0, 5, 0] }}
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#7a4c29]/14 bg-[#fff7ef]/38 px-3 py-1.5 text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#6d4326]/82 backdrop-blur sm:mt-7 sm:gap-3 sm:px-3.5 sm:py-2 sm:text-[0.78rem] sm:tracking-[0.18em]"
              href="#menu"
              transition={{
                duration: 1.8,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              <span className="relative flex h-5 w-5 items-start justify-center rounded-full border border-[#b87038]/35">
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5], y: [0, 4, 0] }}
                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#b87038]"
                  transition={{
                    duration: 1.4,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              </span>
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#b87038]" />
            </motion.a>
          </div>

          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="hero-animation-wrap justify-self-end"
            initial={{ opacity: 0, x: 24 }}
            transition={{ delay: 0.65, duration: 0.9, ease: "easeOut" }}
          >
            <div className="hero-animation-shell">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(255, 218, 158, 0.42) 0%, rgba(255, 218, 158, 0.16) 28%, transparent 62%)",
                }}
              />
              <DotLottieCanvas
                ariaLabel="Animated coffee love illustration"
                className="hero-animation-player"
                src="/Coffee love.lottie"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hero-bottom-cut" aria-hidden="true" />
    </section>
  );
}
