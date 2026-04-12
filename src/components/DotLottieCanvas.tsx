"use client";

import { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";

type DotLottieCanvasProps = {
  ariaLabel: string;
  className?: string;
  loop?: boolean;
  src: string;
};

export function DotLottieCanvas({
  ariaLabel,
  className,
  loop = true,
  src,
}: DotLottieCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const animation = new DotLottie({
      autoplay: true,
      canvas: canvasRef.current,
      loop,
      src,
    });

    return () => {
      animation.destroy();
    };
  }, [loop, src]);

  return <canvas aria-label={ariaLabel} className={className} ref={canvasRef} role="img" />;
}
