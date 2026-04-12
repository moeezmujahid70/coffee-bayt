"use client";

import { DotLottieCanvas } from "@/components/DotLottieCanvas";

export function FooterCoffeeAnimation() {
  return (
    <div className="footer-animation-shell">
      <DotLottieCanvas
        ariaLabel="Animated coffee cup"
        className="footer-animation-player"
        src="/Cup of Coffee.lottie"
      />
    </div>
  );
}
