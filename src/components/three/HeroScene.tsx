"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HeroSceneFallback } from "@/components/three/HeroSceneFallback";
import { WebGLErrorBoundary } from "@/components/three/WebGLErrorBoundary";
import { cn } from "@/lib/cn";

interface NavigatorCapabilities extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

let cachedWebGLSupport: boolean | null = null;

function hasWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { powerPreference: "high-performance" }) ||
      canvas.getContext("webgl");
    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }

    const loseContext = gl.getExtension("WEBGL_lose_context");
    loseContext?.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

function getWebGLSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;
  if (!isDesktopOrTablet) {
    return false;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) {
    return false;
  }

  const nav = navigator as NavigatorCapabilities;
  if (
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 2
  ) {
    return false;
  }

  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return false;
  }

  if (nav.connection?.saveData) {
    return false;
  }

  return hasWebGLSupport();
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribeMediaPreferences(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const widthQuery = window.matchMedia("(min-width: 768px)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  widthQuery.addEventListener("change", onStoreChange);
  motionQuery.addEventListener("change", onStoreChange);

  return () => {
    widthQuery.removeEventListener("change", onStoreChange);
    motionQuery.removeEventListener("change", onStoreChange);
  };
}

const LazyHeroCanvas = dynamic(
  () => import("./HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => <HeroSceneFallback />,
  }
);

interface HeroSceneProps {
  ariaLabel: string;
  statusWebgl: string;
  statusFallback: string;
  coordinates: string;
  className?: string;
}

export function HeroScene({
  ariaLabel,
  statusWebgl,
  statusFallback,
  coordinates,
  className,
}: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const canRenderWebGL = useSyncExternalStore(
    subscribeMediaPreferences,
    getWebGLSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05, rootMargin: "80px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const showWebGL = canRenderWebGL && !contextLost;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-surface md:aspect-square",
        className
      )}
    >
      {showWebGL ? (
        <WebGLErrorBoundary fallback={<HeroSceneFallback />}>
          <LazyHeroCanvas
            isActive={isInView}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundary>
      ) : (
        <HeroSceneFallback />
      )}

      {/* Subtle corner HUD metadata using logical positioning */}
      <div className="pointer-events-none absolute bottom-3 start-3 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-text-muted backdrop-blur-sm">
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            showWebGL ? "bg-accent" : "bg-text-muted"
          )}
          aria-hidden="true"
        />
        <span>{showWebGL ? statusWebgl : statusFallback}</span>
      </div>

      <div className="pointer-events-none absolute bottom-3 end-3 rounded-full border border-white/[0.08] bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-text-muted backdrop-blur-sm">
        {coordinates}
      </div>
    </div>
  );
}
