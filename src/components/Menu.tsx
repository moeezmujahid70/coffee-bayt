"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MenuCategory } from "@/lib/constants";

type MenuProps = {
  categories: MenuCategory[];
  fullMenuHref?: string;
  heading?: string;
  orderOnlineHref?: string;
  orderOnlineLabel?: string;
  showFullMenuLink?: boolean;
  summary?: string;
};

export function Menu({
  categories,
  fullMenuHref = "/menu",
  heading = "A menu designed for lingering.",
  orderOnlineHref,
  orderOnlineLabel = "Order online",
  showFullMenuLink = true,
  summary = "The layout follows the Stitch reference: generous cards, editorial spacing, and food-first imagery that can later be replaced slot by slot.",
}: MenuProps) {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<MenuCategory["id"]>(categories[0].id);
  const activeCategory = categories.find((category) => category.id === activeTab) ?? categories[0];

  return (
    <section className="bg-warm-white py-20 sm:py-24" id="menu">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-kicker">Our curation</p>
          <h2 className="section-title mt-4">{heading}</h2>
          <p className="section-copy mt-4">{summary}</p>
        </div>

        <div className="menu-tabs mt-10">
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

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
                <h3 className="text-2xl text-brown">{item.name}</h3>
                <p className="text-sm leading-6 text-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {showFullMenuLink || orderOnlineHref ? (
          <div className="menu-actions mt-10">
            {showFullMenuLink ? (
              <Link className="button-secondary" href={fullMenuHref}>
                See full menu
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
            {orderOnlineHref ? (
              <a
                className="button-primary"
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
