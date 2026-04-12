"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { MotionTeaserContent } from "@/lib/constants";

type MotionTeaserProps = {
  content: MotionTeaserContent;
  exploreLabel?: string;
};

export function MotionTeaser({
  content,
  exploreLabel = "Explore the menu",
}: MotionTeaserProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="section-shell">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.65, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="section-intro"
        >
          <p className="section-kicker">{content.eyebrow}</p>
          <h2 className="section-title mt-4">{content.heading}</h2>
          <p className="section-copy mt-4">{content.summary}</p>
        </motion.div>

        <div className="motion-teaser-grid mx-auto mt-8 max-w-6xl sm:mt-10">
          {content.clips.map((clip, index) => (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={reduceMotion ? undefined : { duration: 0.7, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.25 }}
              className={`motion-teaser-card ${index === 0 ? "motion-teaser-card-feature" : ""}`}
              key={clip.path}
            >
              <video
                aria-label={clip.alt}
                autoPlay
                className="motion-teaser-video"
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={clip.path} type="video/mp4" />
              </video>
            </motion.div>
          ))}
        </div>

        <div className="mt-7 flex justify-center sm:mt-8">
          <a className="button-secondary w-full sm:w-auto" href="#menu">
            {exploreLabel}
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
