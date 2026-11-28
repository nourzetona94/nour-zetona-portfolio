"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { getDirection, type Locale } from "@/lib/i18n";

type CursorMode = "default" | "pointer" | "view";
type CursorSurface = "light" | "dark";

const LIGHT_INK = "#0E0E10";
const DARK_INK = "#FAFAFA";
const CUSTOM_CURSOR_CLASS = "has-custom-cursor";

interface CustomCursorProps {
  locale: Locale;
}

function subscribeFinePointer(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mediaQuery = window.matchMedia("(pointer: fine)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(pointer: fine)").matches;
}

function getFinePointerServerSnapshot(): boolean {
  return false;
}

function resolveCursorMode(target: Element | null): CursorMode {
  if (!target) {
    return "default";
  }
  if (target.closest('[data-cursor="view"]')) {
    return "view";
  }
  if (target.closest('a, button:not(:disabled), [data-cursor="pointer"]')) {
    return "pointer";
  }
  return "default";
}

function resolveCursorSurface(target: Element | null): CursorSurface {
  if (!target) {
    return "light";
  }

  const surfaceHost = target.closest<HTMLElement>("[data-surface]");
  if (surfaceHost) {
    return surfaceHost.dataset.surface === "dark" ? "dark" : "light";
  }

  if (target.closest("#hero, #work, #contact")) {
    return "dark";
  }

  return "light";
}

export function CustomCursor({ locale }: CustomCursorProps) {
  const tWork = useTranslations("work");
  const dir = getDirection(locale);
  const { reducedMotion } = useSmoothScroll();

  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const indicatorWrapRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const pillWrapRef = useRef<HTMLDivElement | null>(null);
  const pillInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) {
      document.documentElement.classList.remove(CUSTOM_CURSOR_CLASS);
      return;
    }

    const containerEl = containerRef.current;
    const indicatorWrap = indicatorWrapRef.current;
    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const pillWrap = pillWrapRef.current;
    const pillInnerEl = pillInnerRef.current;

    if (
      !containerEl ||
      !indicatorWrap ||
      !dotEl ||
      !ringEl ||
      !pillWrap ||
      !pillInnerEl
    ) {
      return;
    }

    const rootEl = document.documentElement;
    rootEl.classList.add(CUSTOM_CURSOR_CLASS);

    let currentMode: CursorMode = "default";
    let currentSurface: CursorSurface = "light";
    let isVisible = false;
    let lastX = 0;
    let lastY = 0;
    let recheckTimer: number | null = null;
    let scrollRafId: number | null = null;

    containerEl.dataset.cursorMode = currentMode;
    containerEl.dataset.cursorSurface = currentSurface;

    let indicatorX: (value: number) => gsap.core.Tween;
    let indicatorY: (value: number) => gsap.core.Tween;
    let pillX: (value: number) => gsap.core.Tween;
    let pillY: (value: number) => gsap.core.Tween;

    const ctx = gsap.context(() => {
      gsap.set([indicatorWrap, pillWrap], {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 1,
      });
      gsap.set(dotEl, {
        scale: 1,
        opacity: 1,
        backgroundColor: LIGHT_INK,
      });
      gsap.set(ringEl, {
        scale: 0.35,
        opacity: 0,
        borderColor: LIGHT_INK,
      });
      gsap.set(pillInnerEl, { scale: 0.72, opacity: 0 });

      indicatorX = gsap.quickTo(indicatorWrap, "x", {
        duration: 0.28,
        ease: "power3.out",
      });
      indicatorY = gsap.quickTo(indicatorWrap, "y", {
        duration: 0.28,
        ease: "power3.out",
      });
      pillX = gsap.quickTo(pillWrap, "x", {
        duration: 0.28,
        ease: "power3.out",
      });
      pillY = gsap.quickTo(pillWrap, "y", {
        duration: 0.28,
        ease: "power3.out",
      });
    }, containerRef);

    const applySurface = (nextSurface: CursorSurface) => {
      if (nextSurface === currentSurface) {
        return;
      }
      currentSurface = nextSurface;
      containerEl.dataset.cursorSurface = nextSurface;

      const color = nextSurface === "dark" ? DARK_INK : LIGHT_INK;
      gsap.to(dotEl, {
        backgroundColor: color,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(ringEl, {
        borderColor: color,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const applyMode = (nextMode: CursorMode) => {
      if (nextMode === currentMode) {
        return;
      }
      currentMode = nextMode;
      containerEl.dataset.cursorMode = nextMode;

      if (nextMode === "default") {
        gsap.to(dotEl, {
          scale: 1,
          opacity: 1,
          duration: 0.24,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(ringEl, {
          scale: 0.35,
          opacity: 0,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(pillInnerEl, {
          scale: 0.72,
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        return;
      }

      if (nextMode === "pointer") {
        gsap.to(dotEl, {
          scale: 0.25,
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(ringEl, {
          scale: 1,
          opacity: 1,
          duration: 0.28,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(pillInnerEl, {
          scale: 0.72,
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        return;
      }

      gsap.to(dotEl, {
        scale: 0.2,
        opacity: 0,
        duration: 0.18,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(ringEl, {
        scale: 0.45,
        opacity: 0,
        duration: 0.18,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(pillInnerEl, {
        scale: 1,
        opacity: 1,
        duration: 0.26,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const syncFromTarget = (target: Element | null) => {
      applySurface(resolveCursorSurface(target));
      applyMode(resolveCursorMode(target));
    };

    const hideCursor = () => {
      if (!isVisible) {
        return;
      }
      isVisible = false;
      gsap.to([indicatorWrap, pillWrap], {
        opacity: 0,
        duration: 0.18,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        rootEl.classList.remove(CUSTOM_CURSOR_CLASS);
        hideCursor();
        return;
      }

      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      rootEl.classList.add(CUSTOM_CURSOR_CLASS);
      lastX = event.clientX;
      lastY = event.clientY;

      if (!isVisible) {
        isVisible = true;
        gsap.set([indicatorWrap, pillWrap], { x: lastX, y: lastY });
        gsap.to([indicatorWrap, pillWrap], {
          opacity: 1,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        indicatorX(lastX);
        indicatorY(lastY);
        pillX(lastX);
        pillY(lastY);
      }

      const target =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(lastX, lastY);
      syncFromTarget(target);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        rootEl.classList.remove(CUSTOM_CURSOR_CLASS);
        hideCursor();
        return;
      }
      if (!isVisible) {
        return;
      }
      const activeWrap = currentMode === "view" ? pillWrap : indicatorWrap;
      gsap.to(activeWrap, {
        scale: 0.86,
        duration: 0.14,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handlePointerUp = () => {
      if (!isVisible) {
        return;
      }
      gsap.to([indicatorWrap, pillWrap], {
        scale: 1,
        duration: 0.22,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (recheckTimer !== null) {
        window.clearTimeout(recheckTimer);
      }
      recheckTimer = window.setTimeout(() => {
        recheckTimer = null;
        if (!isVisible) {
          return;
        }
        syncFromTarget(document.elementFromPoint(lastX, lastY));
      }, 60);
    };

    const handleScroll = () => {
      if (!isVisible || scrollRafId !== null) {
        return;
      }
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = null;
        if (!isVisible) {
          return;
        }
        syncFromTarget(document.elementFromPoint(lastX, lastY));
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", hideCursor);
    rootEl.addEventListener("mouseleave", hideCursor);

    return () => {
      if (recheckTimer !== null) {
        window.clearTimeout(recheckTimer);
      }
      if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", hideCursor);
      rootEl.removeEventListener("mouseleave", hideCursor);
      rootEl.classList.remove(CUSTOM_CURSOR_CLASS);
      ctx.revert();
    };
  }, [isFinePointer, locale, reducedMotion]);

  if (!isFinePointer || reducedMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      dir="ltr"
      aria-hidden="true"
      data-testid="custom-cursor"
      data-cursor-mode="default"
      data-cursor-surface="light"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Background-aware dot & interactive ring */}
      <div
        ref={indicatorWrapRef}
        className="pointer-events-none absolute start-0 top-0 flex items-center justify-center opacity-0 will-change-transform"
      >
        <span
          ref={dotRef}
          className="block h-3 w-3 rounded-full bg-ink will-change-transform"
        />
        <span
          ref={ringRef}
          className="absolute h-10 w-10 rounded-full border-[1.5px] border-ink opacity-0 will-change-transform"
        />
      </div>

      {/* High-contrast white pill for dark Featured Work cards */}
      <div
        ref={pillWrapRef}
        className="pointer-events-none absolute start-0 top-0 opacity-0 will-change-transform"
      >
        <div
          ref={pillInnerRef}
          dir={dir}
          data-testid="work-cursor-pill"
          className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-[#FAFAFA] px-4 py-2 font-mono text-[11px] font-semibold text-[#0E0E10] opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.45)] will-change-transform ltr:tracking-[0.14em] rtl:tracking-normal"
        >
          <span>{tWork("cursorView")}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 rtl:-scale-x-100"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
