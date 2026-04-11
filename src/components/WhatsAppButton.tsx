"use client";

import { MessageCircle } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

type WhatsAppButtonProps = {
  href: string;
  srLabel?: string;
};

export function WhatsAppButton({
  href,
  srLabel = "Message Coffee Bayt on WhatsApp",
}: WhatsAppButtonProps) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (current < 72) {
      setVisible(true);
      return;
    }

    setVisible(current > previous);
  });

  return (
    <motion.a
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 24,
        scale: visible ? 1 : 0.92,
      }}
      className="whatsapp-button fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-warm hover:scale-105 focus-visible:outline-white sm:bottom-8 sm:right-8"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      transition={{ duration: 0.24, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
    >
      <motion.span
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.span>
      <span className="sr-only">{srLabel}</span>
    </motion.a>
  );
}
