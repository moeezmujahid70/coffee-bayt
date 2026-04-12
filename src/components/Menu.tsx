"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { MenuCategory } from "@/lib/constants";

type MenuProps = {
  categories: MenuCategory[];
  fullMenuHref?: string;
  fullMenuLabel?: string;
  heading?: string;
  kicker?: string;
  nextCategoryLabel?: string;
  orderOnlineHref?: string;
  orderOnlineLabel?: string;
  previousCategoryLabel?: string;
  showFullMenuLink?: boolean;
  summary?: string;
};

export function Menu({
  categories,
  fullMenuHref = "/menu",
  fullMenuLabel = "See full menu",
  heading = "A menu designed for lingering.",
  kicker = "Our curation",
  nextCategoryLabel = "Show next menu category",
  orderOnlineHref,
  orderOnlineLabel = "Order online",
  previousCategoryLabel = "Show previous menu category",
  showFullMenuLink = true,
  summary = "The layout follows the Stitch reference: generous cards, editorial spacing, and food-first imagery that can later be replaced slot by slot.",
}: MenuProps) {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<MenuCategory["id"]>(categories[0].id);
  const activeIndex = categories.findIndex((category) => category.id === activeTab);
  const activeCategory = categories.find((category) => category.id === activeTab) ?? categories[0];

  const goToCategory = (direction: "prev" | "next") => {
    const nextIndex =
      direction === "next"
        ? (activeIndex + 1) % categories.length
        : (activeIndex - 1 + categories.length) % categories.length;

    setActiveTab(categories[nextIndex].id);
  };

  return (
    <section className="bg-warm-white py-16 sm:py-24" id="menu">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-kicker">{kicker}</p>
          <h2 className="section-title mt-4">{heading}</h2>
          <p className="section-copy mt-4">{summary}</p>
        </div>

        <div className="menu-slider-head mt-8 sm:mt-10">
          <button
            aria-label={previousCategoryLabel}
            className="menu-slider-button"
            onClick={() => goToCategory("prev")}
            type="button"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="menu-tabs">
          {categories.map((category) => {
            const isActive = category.id === activeTab;

            return (
              <button
                className={`menu-tab ${isActive ? "menu-tab-active text-white" : "text-muted hover:text-brown"}`}
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                type="button"
              >
                {isActive ? (
                  <motion.span
                    layoutId="menu-active-pill"
                    className="absolute inset-0 rounded-full bg-brown"
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  />
                ) : null}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
          </div>

          <button
            aria-label={nextCategoryLabel}
            className="menu-slider-button"
            onClick={() => goToCategory("next")}
            type="button"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="menu-slider-progress" aria-hidden="true">
          <div className="menu-slider-progress-track">
            <motion.span
              animate={{
                width: `${100 / categories.length}%`,
                x: `${activeIndex * 100}%`,
              }}
              className="menu-slider-progress-thumb"
              transition={{ duration: 0.28, ease: "easeInOut" }}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {activeCategory.items.map((item, index) => (
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={reduceMotion ? undefined : { duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
              className="menu-card surface-card overflow-hidden"
              key={item.name}
            >
              <div className="menu-image-frame relative">
                <Image
                  src={item.image.path}
                  alt={item.image.alt}
                  data-instagram-slot={item.image.slot}
                  data-replace-with={item.image.replaceWith}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="menu-card-copy">
                <h3 className="text-[1.45rem] leading-tight text-brown sm:text-2xl">{item.name}</h3>
                <p className="text-sm leading-6 text-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {showFullMenuLink || orderOnlineHref ? (
          <div className="menu-actions mt-8 sm:mt-10">
            {showFullMenuLink ? (
              <Link className="button-secondary w-full sm:w-auto" href={fullMenuHref}>
                {fullMenuLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
            {orderOnlineHref ? (
              <a
                className="button-primary w-full sm:w-auto"
                href={orderOnlineHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                {orderOnlineLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
