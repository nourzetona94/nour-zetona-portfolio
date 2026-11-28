"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

const EDITORIAL_PORTRAIT_PATH = "/images/nour-zetona-hero-image.webp";

interface EditorialPortraitProps {
  hasPortrait: boolean;
  alt: string;
  variant: "hero" | "avatar";
  caption?: string;
  className?: string;
}

export function EditorialPortrait({
  hasPortrait,
  alt,
  variant,
  caption,
  className,
}: EditorialPortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = hasPortrait && !imgFailed;

  if (variant === "avatar") {
    return (
      <span
        className={cn(
          "relative inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-finale-hairline bg-finale-surface align-middle sm:h-20 sm:w-20",
          className
        )}
      >
        {showImage ? (
          <Image
            src={EDITORIAL_PORTRAIT_PATH}
            alt={alt}
            fill
            sizes="80px"
            className="object-cover object-top"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span
            aria-label={alt}
            className="flex h-full w-full items-center justify-center font-mono text-sm font-semibold tracking-wider text-finale-ink sm:text-lg"
          >
            NZ
          </span>
        )}
      </span>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-stone",
        className
      )}
    >
      {showImage ? (
        <Image
          src={EDITORIAL_PORTRAIT_PATH}
          alt={alt}
          fill
          preload
          sizes="(max-width: 768px) 90vw, 400px"
          className="object-cover object-top grayscale"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#EAEAE6] via-[#E1E1DC] to-[#D6D6CF] p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-xl border border-hairline"
          />

          <span
            aria-hidden="true"
            className="relative z-10 font-sans text-6xl font-medium tracking-[-0.04em] text-ink/25 select-none sm:text-7xl"
          >
            NZ
          </span>

          {caption ? (
            <span className="relative z-10 mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              {caption}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
