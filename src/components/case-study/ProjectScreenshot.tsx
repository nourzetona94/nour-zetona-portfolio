"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/content/projects";
import { cn } from "@/lib/cn";

interface ProjectScreenshotProps {
  project: ProjectItem;
  fallbackCaption: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}

export function ProjectScreenshot({
  project,
  fallbackCaption,
  sizes,
  eager = false,
  className,
}: ProjectScreenshotProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.screenshotSrc) && !imgFailed;

  return (
    <div className={cn("relative h-full w-full bg-finale", className)}>
      {showImage && project.screenshotSrc ? (
        <Image
          src={project.screenshotSrc}
          alt={project.screenshotAlt}
          fill
          quality={90}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-cover object-top"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-finale p-6 text-start text-finale-ink sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-xl border border-finale-hairline"
          />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase text-finale-muted ltr:tracking-[0.18em] rtl:tracking-normal">
              {fallbackCaption}
            </span>
            <span
              dir="ltr"
              className="rounded-full border border-finale-hairline bg-finale-surface px-3 py-1 font-mono text-[11px] text-finale-muted"
            >
              {project.publicLabel}
            </span>
          </div>

          <div className="relative z-10 space-y-2">
            <span
              aria-hidden="true"
              className="block font-mono text-4xl font-bold tracking-[-0.04em] text-finale-ink/15 sm:text-5xl"
            >
              {project.number}
            </span>
            <p className="text-2xl font-bold text-finale-ink sm:text-4xl ltr:tracking-[-0.03em] rtl:tracking-normal">
              {project.title}
            </p>
            <p className="font-mono text-xs text-finale-muted">
              {project.roleAttribution}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
