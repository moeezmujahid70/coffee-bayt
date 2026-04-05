"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Coffee, Croissant } from "lucide-react";
import { HighlightItem } from "@/lib/constants";

type HighlightsBarProps = {
  items: HighlightItem[];
};

const iconMap = {
  "badge-check": BadgeCheck,
  coffee: Coffee,
  bagel: Croissant,
};

export function HighlightsBar({ items }: HighlightsBarProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative -mt-16 pb-10 sm:-mt-20 sm:pb-16">
      <div className="section-shell">
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={reduceMotion ? undefined : { duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.35 }}
                className="surface-card p-6 text-center transition-shadow duration-200 hover:shadow-lg sm:p-7"
                key={item.title}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-terracotta">
                  <Icon className="h-7 w-7" />
                </div>
                <h2 className="text-2xl text-brown">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
