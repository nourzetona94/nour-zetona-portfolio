"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import type { Locale } from "@/lib/i18n";

interface ScrollProgressBarProps {
  locale: Locale;
}

export function ScrollProgressBar({ locale }: ScrollProgressBarProps) {
  const { reducedMotion } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !barRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      if (!barRef.current) {
        return;
      }

      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[2px] mix-blend-difference"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-white/85 will-change-transform rtl:origin-right"
      />
    </div>
  );
}
