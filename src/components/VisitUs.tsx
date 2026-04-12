"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, MapPinned } from "lucide-react";
import { VisitUsContent } from "@/lib/constants";

type VisitUsProps = {
  addressLabel?: string;
  content: VisitUsContent;
  mapTitle?: string;
  openingHoursLabel?: string;
};

export function VisitUs({
  addressLabel = "Address",
  content,
  mapTitle = "Coffee Bayt on Google Maps",
  openingHoursLabel = "Opening Hours",
}: VisitUsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24" id="visit">
      <div className="visit-grid section-shell">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.25 }}
          className="surface-card p-5 sm:p-8"
        >
          <p className="section-kicker">{content.eyebrow}</p>
          <h2 className="section-title mt-4">{content.heading}</h2>
          <p className="section-copy mt-4">{content.summary}</p>

          <div className="mt-7 grid gap-5 sm:mt-8 sm:gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-terracotta">
                {openingHoursLabel}
              </h3>
              <div className="mt-4 space-y-3">
                {content.hours.map((entry) => (
                  <div className="flex items-center justify-between gap-4 text-sm text-brown" key={entry.days}>
                    <span>{entry.days}</span>
                    <span className="font-semibold">{entry.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-terracotta">
                {addressLabel}
              </h3>
              <div className="mt-4 space-y-2 text-sm text-brown">
                {content.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          <a
            className="button-primary mt-7 w-full sm:mt-8 sm:w-auto"
            href={content.directions.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <MapPinned className="h-4 w-4" />
            {content.directions.label}
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.08, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="surface-card overflow-hidden p-2"
        >
          <iframe
            className="map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={content.mapEmbedUrl}
            title={mapTitle}
          />
        </motion.div>
      </div>
    </section>
  );
}
