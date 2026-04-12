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
    <section className="relative -mt-12 pb-8 sm:-mt-20 sm:pb-16">
      <div className="section-shell">
        <div className="grid gap-3.5 md:grid-cols-3 md:gap-4">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={reduceMotion ? undefined : { duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.35 }}
                className="surface-card p-5 text-center transition-shadow duration-200 hover:shadow-lg sm:p-7"
                key={item.title}
              >
                <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-terracotta sm:mb-4 sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h2 className="text-[1.55rem] leading-tight text-brown sm:text-2xl">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-6 text-muted sm:mt-3">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
