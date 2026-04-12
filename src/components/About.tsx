"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import Image from "next/image";
import { AboutContent } from "@/lib/constants";

type AboutProps = {
  content: AboutContent;
};

export function About({ content }: AboutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-warm-white py-16 sm:py-24" id="about">
      <div className="about-grid section-shell">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="section-kicker">{content.eyebrow}</p>
          <h2 className="section-title mt-4">{content.heading}</h2>
          <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
            {content.body.map((paragraph) => (
              <p className="section-copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.08, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="surface-card overflow-hidden p-4 sm:p-6"
        >
          <div className="gallery-grid">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              whileInView={reduceMotion ? {} : { opacity: 1, scale: 1 }}
              transition={reduceMotion ? undefined : { duration: 0.5, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.25 }}
              className="gallery-primary relative overflow-hidden rounded-xl"
            >
              <Image
                src={content.gallery[0].path}
                alt={content.gallery[0].alt}
                data-instagram-slot={content.gallery[0].slot}
                data-replace-with={content.gallery[0].replaceWith}
                fill
                sizes="(max-width: 639px) 100vw, 60vw"
                className="object-cover"
              />
            </motion.div>
            <div className="gallery-stack">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                whileInView={reduceMotion ? {} : { opacity: 1, scale: 1 }}
                transition={reduceMotion ? undefined : { duration: 0.48, delay: 0.08, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className="gallery-secondary relative overflow-hidden rounded-xl"
              >
                <Image
                  src={content.gallery[1].path}
                  alt={content.gallery[1].alt}
                  data-instagram-slot={content.gallery[1].slot}
                  data-replace-with={content.gallery[1].replaceWith}
                  fill
                  sizes="(max-width: 639px) 100vw, 30vw"
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={reduceMotion ? undefined : { duration: 0.48, delay: 0.12, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.35 }}
                className="rounded-xl bg-cream p-4 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="instagram-badge">
                    <Camera className="h-4 w-4" />
                  </span>
                  <h3 className="text-[1.45rem] leading-tight text-brown sm:text-2xl">{content.teaserTitle}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{content.teaserDescription}</p>
                <a
                  className="button-primary mt-5 w-full"
                  href={content.button.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {content.button.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
