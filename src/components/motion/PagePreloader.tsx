"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

export const PRELOADER_LIFT_EVENT = "portfolio:preloader-lift";

const N_PORTAL_PATH =
  "M 640 544 L 640 356 L 692 356 L 754 468 L 754 356 L 800 356 L 800 544 L 748 544 L 686 432 L 686 544 Z";

export function PagePreloader() {
  const { reducedMotion } = useSmoothScroll();
  const [done, setDone] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const solidBackdropRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const maskLetterRef = useRef<SVGPathElement | null>(null);
  const outlineLetterRef = useRef<SVGPathElement | null>(null);

  const word1Ref = useRef<HTMLSpanElement | null>(null);
  const word2Ref = useRef<HTMLSpanElement | null>(null);
  const word3Ref = useRef<HTMLSpanElement | null>(null);
  const nameInitialRef = useRef<HTMLSpanElement | null>(null);
  const nameRestRef = useRef<HTMLSpanElement | null>(null);

  const counterRef = useRef<HTMLSpanElement | null>(null);
  const progressTrackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const markLifted = () => {
      document.documentElement.dataset.preloaderState = "lifted";
      window.dispatchEvent(new CustomEvent(PRELOADER_LIFT_EVENT));
    };

    if (reducedMotion || !overlayRef.current) {
      markLifted();
      return;
    }

    document.documentElement.dataset.preloaderState = "active";

    const ctx = gsap.context(() => {
      const words = [word1Ref.current, word2Ref.current, word3Ref.current].filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const progress = { value: 0 };

      gsap.set(words, { yPercent: 100, opacity: 0 });
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 0 });
      }
      if (svgRef.current) {
        gsap.set(svgRef.current, { opacity: 0 });
      }
      if (maskLetterRef.current) {
        gsap.set(maskLetterRef.current, {
          scale: 1,
          svgOrigin: "720 450",
        });
      }
      if (outlineLetterRef.current) {
        gsap.set(outlineLetterRef.current, {
          opacity: 0,
          scale: 1,
          svgOrigin: "720 450",
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
        },
      });

      if (counterRef.current) {
        tl.to(
          progress,
          {
            value: 100,
            duration: 1.28,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${String(
                  Math.round(progress.value)
                ).padStart(2, "0")}%`;
              }
            },
          },
          0
        );
      }

      if (progressBarRef.current) {
        tl.to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 1.28,
            ease: "power2.inOut",
          },
          0
        );
      }

      if (word1Ref.current) {
        tl.to(
          word1Ref.current,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: "power3.inOut",
          },
          0
        ).to(
          word1Ref.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.32,
            ease: "power3.inOut",
          },
          0.4
        );
      }

      if (word2Ref.current) {
        tl.to(
          word2Ref.current,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: "power3.inOut",
          },
          0.4
        ).to(
          word2Ref.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.32,
            ease: "power3.inOut",
          },
          0.8
        );
      }

      if (word3Ref.current) {
        tl.to(
          word3Ref.current,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.38,
            ease: "power3.inOut",
          },
          0.8
        );
      }

      if (svgRef.current) {
        tl.set(svgRef.current, { opacity: 1 }, 1.3);
      }

      const handoffFadeTargets = [
        solidBackdropRef.current,
        nameRestRef.current,
        nameInitialRef.current,
        counterRef.current,
        progressTrackRef.current,
      ].filter(Boolean);

      if (handoffFadeTargets.length > 0) {
        tl.to(
          handoffFadeTargets,
          {
            opacity: 0,
            duration: 0.22,
            ease: "power2.out",
          },
          1.3
        );
      }

      if (outlineLetterRef.current) {
        tl.to(
          outlineLetterRef.current,
          {
            opacity: 1,
            duration: 0.22,
            ease: "power2.out",
          },
          1.3
        );
      }

      tl.call(markLifted, undefined, 1.52);
      tl.set(overlayRef.current, { pointerEvents: "none" }, 1.52);

      if (maskLetterRef.current) {
        tl.to(
          maskLetterRef.current,
          {
            scale: 48,
            duration: 0.9,
            ease: "power4.inOut",
            svgOrigin: "720 450",
          },
          1.52
        );
      }

      if (outlineLetterRef.current) {
        tl.to(
          outlineLetterRef.current,
          {
            scale: 12,
            opacity: 0,
            duration: 0.35,
            ease: "power3.in",
            svgOrigin: "720 450",
          },
          1.52
        );
      }

      if (svgRef.current) {
        tl.to(
          svgRef.current,
          {
            opacity: 0,
            duration: 0.18,
            ease: "power1.out",
          },
          2.24
        );
      }
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  if (done || reducedMotion) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden text-[#FAFAFA]"
    >
      {/* Layer 1: SVG Mask Portal Curtain (Hidden until N handoff) */}
      <svg
        ref={svgRef}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      >
        <defs>
          <mask
            id="preloader-n-portal-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1440"
            height="900"
          >
            <rect x="0" y="0" width="1440" height="900" fill="white" />
            <path ref={maskLetterRef} fill="black" d={N_PORTAL_PATH} />
          </mask>
        </defs>

        <rect
          x="0"
          y="0"
          width="1440"
          height="900"
          fill="#111114"
          mask="url(#preloader-n-portal-mask)"
        />
        <path
          ref={outlineLetterRef}
          fill="none"
          stroke="#FAFAFA"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          style={{ opacity: 0 }}
          d={N_PORTAL_PATH}
        />
      </svg>

      {/* Layer 2: Solid Opaque Backing During Word Sequence */}
      <div
        ref={solidBackdropRef}
        className="pointer-events-none absolute inset-0 bg-finale"
      />

      {/* Fast Editorial Word Sequence */}
      <div
        dir="ltr"
        className="relative z-10 grid place-items-center overflow-hidden px-4 font-sans"
      >
        <span
          ref={word1Ref}
          className="col-start-1 row-start-1 whitespace-nowrap py-1 text-[clamp(2rem,6vw,4.5rem)] font-medium leading-[1.15] tracking-tight text-[#FAFAFA] opacity-0 will-change-transform"
        >
          Architecture
        </span>
        <span
          ref={word2Ref}
          className="col-start-1 row-start-1 whitespace-nowrap py-1 text-[clamp(2rem,6vw,4.5rem)] font-medium leading-[1.15] tracking-tight text-[#FAFAFA] opacity-0 will-change-transform"
        >
          Motion
        </span>
        <span
          ref={word3Ref}
          className="col-start-1 row-start-1 whitespace-nowrap py-1 text-[clamp(2rem,6vw,4.5rem)] font-medium leading-[1.15] tracking-tight text-[#FAFAFA] opacity-0 will-change-transform"
        >
          <span ref={nameInitialRef}>N</span>
          <span ref={nameRestRef}>our Zetona</span>
        </span>
      </div>

      {/* Monospace Progress Counter */}
      <span
        ref={counterRef}
        dir="ltr"
        className="pointer-events-none absolute bottom-8 end-8 z-10 font-mono text-xs tracking-[0.14em] text-[#FAFAFA]/65 tabular-nums sm:bottom-10 sm:end-12 sm:text-sm"
      >
        00%
      </span>

      {/* 1px Bottom Progress Bar */}
      <div
        ref={progressTrackRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-finale-hairline"
      >
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full w-full origin-left bg-[#FAFAFA]/75 will-change-transform rtl:origin-right"
        />
      </div>
    </div>
  );
}
