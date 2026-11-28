"use client";

import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProjectScreenshot } from "@/components/case-study/ProjectScreenshot";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  getProjects,
  getProjectsUiCopy,
  type ProjectItem,
} from "@/content/projects";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface SelectedWorkSectionProps {
  locale: Locale;
}

interface WorkGalleryCardProps {
  project: ProjectItem;
  index: number;
  metaLabel: string;
  fallbackCaption: string;
  isFlagship: boolean;
  isStaggeredEnd: boolean;
  reducedMotion: boolean;
  onOpen: (slug: ProjectItem["slug"]) => void;
  onImageEnter: (event: MouseEvent<HTMLDivElement>) => void;
  onImageMove: (event: MouseEvent<HTMLDivElement>) => void;
  onImageLeave: () => void;
  registerCardRefs: (
    index: number,
    columnEl: HTMLDivElement | null,
    cardEl: HTMLElement | null
  ) => void;
}

function WorkGalleryCard({
  project,
  index,
  metaLabel,
  fallbackCaption,
  isFlagship,
  isStaggeredEnd,
  reducedMotion,
  onOpen,
  onImageEnter,
  onImageMove,
  onImageLeave,
  registerCardRefs,
}: WorkGalleryCardProps) {
  const columnRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);

  const tiltQuickRef = useRef<{
    rotateX: ((value: number) => gsap.core.Tween) | null;
    rotateY: ((value: number) => gsap.core.Tween) | null;
  }>({ rotateX: null, rotateY: null });

  useEffect(() => {
    registerCardRefs(index, columnRef.current, cardRef.current);
  }, [index, registerCardRefs]);

  useEffect(() => {
    const tiltEl = tiltRef.current;
    if (reducedMotion || !tiltEl) {
      return;
    }

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) {
      return;
    }

    const quick = tiltQuickRef.current;
    gsap.set(tiltEl, { transformPerspective: 1200 });
    quick.rotateX = gsap.quickTo(tiltEl, "rotateX", {
      duration: 0.45,
      ease: "power3.out",
    });
    quick.rotateY = gsap.quickTo(tiltEl, "rotateY", {
      duration: 0.45,
      ease: "power3.out",
    });

    return () => {
      quick.rotateX = null;
      quick.rotateY = null;
      gsap.killTweensOf(tiltEl);
      gsap.set(tiltEl, { clearProps: "rotateX,rotateY,transformPerspective" });
    };
  }, [reducedMotion]);

  function handleMouseEnter(event: MouseEvent<HTMLDivElement>) {
    onImageEnter(event);
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    onImageMove(event);

    const frameEl = frameRef.current;
    const { rotateX, rotateY } = tiltQuickRef.current;
    if (!frameEl || !rotateX || !rotateY) {
      return;
    }

    const rect = frameEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY(normX * 5);
    rotateX(-normY * 5);
  }

  function handleMouseLeave() {
    onImageLeave();
    tiltQuickRef.current.rotateX?.(0);
    tiltQuickRef.current.rotateY?.(0);
  }

  function handleClick() {
    onImageLeave();
    tiltQuickRef.current.rotateX?.(0);
    tiltQuickRef.current.rotateY?.(0);
    onOpen(project.slug);
  }

  return (
    <div
      ref={columnRef}
      className={cn(
        "min-w-0",
        isFlagship && "md:col-span-2",
        isStaggeredEnd && "md:mt-24",
        !reducedMotion && !isFlagship && "lg:will-change-transform"
      )}
    >
      <article ref={cardRef} className="min-w-0">
        <button
          type="button"
          onClick={handleClick}
          aria-haspopup="dialog"
          className="group block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
        >
          <div className="[perspective:1200px]">
            <div ref={tiltRef} className="will-change-transform">
              {/* Full-Bleed Luxury Frame */}
              <div
                ref={frameRef}
                onMouseEnter={handleMouseEnter}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={cn(
                  "relative w-full overflow-hidden rounded-2xl bg-stone ring-1 ring-ink/10 shadow-[0_12px_40px_rgba(14,14,16,0.06)]",
                  isFlagship
                    ? "aspect-[16/9] lg:aspect-[21/9]"
                    : "aspect-[16/10]"
                )}
              >
                <ProjectScreenshot
                  project={project}
                  fallbackCaption={fallbackCaption}
                  sizes={
                    isFlagship
                      ? "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1184px"
                      : "(max-width: 768px) 100vw, (max-width: 1280px) 46vw, 576px"
                  }
                  eager={isFlagship}
                  className={
                    !reducedMotion
                      ? "transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      : undefined
                  }
                />
              </div>
            </div>
          </div>

          <p className="mt-4 truncate font-mono text-[11px] text-ink-muted ltr:uppercase ltr:tracking-[0.12em] rtl:tracking-normal">
            {metaLabel}
          </p>

          <div className="mt-1.5 flex items-center justify-between gap-4">
            <div className="inline-flex min-w-0 items-center">
              <span
                aria-hidden="true"
                className="inline-flex w-0 shrink-0 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:me-2.5 group-hover:w-6 group-hover:opacity-100 group-focus-visible:me-2.5 group-focus-visible:w-6 group-focus-visible:opacity-100 ltr:-translate-x-2 ltr:group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0"
              >
                <ArrowRight className="h-5 w-5 shrink-0 text-ink rtl:rotate-180" />
              </span>

              <h3 className="relative inline-block overflow-hidden text-2xl font-semibold lg:text-3xl ltr:leading-[1.15] ltr:tracking-[-0.02em] rtl:leading-[1.3] rtl:tracking-normal">
                <span
                  className={cn(
                    "block truncate text-ink",
                    !reducedMotion &&
                      "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                  )}
                >
                  {project.title}
                </span>
                {!reducedMotion ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-full block truncate text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                  >
                    {project.title}
                  </span>
                ) : null}
              </h3>
            </div>

            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-ink-muted/60 transition-all duration-300 ease-out group-hover:text-ink ltr:group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </div>
        </button>
      </article>
    </div>
  );
}

export function SelectedWorkSection({ locale }: SelectedWorkSectionProps) {
  const projects = getProjects(locale);
  const ui = getProjectsUiCopy(locale);
  const tWork = useTranslations("work");
  const dir = getDirection(locale);
  const { openProject } = usePortfolioDrawer();
  const { reducedMotion } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cursorPillRef = useRef<HTMLDivElement | null>(null);

  const columnElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const cardElsRef = useRef<Array<HTMLElement | null>>([]);

  const cursorQuickRef = useRef<{
    x: ((value: number) => gsap.core.Tween) | null;
    y: ((value: number) => gsap.core.Tween) | null;
  }>({ x: null, y: null });

  const registerCardRefs = useCallback(
    (
      index: number,
      columnEl: HTMLDivElement | null,
      cardEl: HTMLElement | null
    ) => {
      columnElsRef.current[index] = columnEl;
      cardElsRef.current[index] = cardEl;
    },
    []
  );

  const canTrackCursor = useCallback(() => {
    if (reducedMotion || typeof window === "undefined") {
      return false;
    }
    return window.matchMedia("(pointer: fine)").matches;
  }, [reducedMotion]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      cardElsRef.current.forEach((cardEl) => {
        if (!cardEl) return;
        gsap.fromTo(
          cardEl,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardEl,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!gridRef.current) {
          return;
        }

        columnElsRef.current.forEach((colEl, index) => {
          if (!colEl || index === 0) {
            return;
          }
          const isEndColumn = index % 2 === 0;
          gsap.fromTo(
            colEl,
            { y: isEndColumn ? 40 : -12 },
            {
              y: isEndColumn ? -40 : 12,
              ease: "none",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  useEffect(() => {
    const pill = cursorPillRef.current;
    if (!pill || !canTrackCursor()) {
      return;
    }

    const quick = cursorQuickRef.current;
    gsap.set(pill, {
      xPercent: -50,
      yPercent: -50,
      scale: 0.72,
      opacity: 0,
    });

    quick.x = gsap.quickTo(pill, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    quick.y = gsap.quickTo(pill, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    return () => {
      quick.x = null;
      quick.y = null;
      gsap.killTweensOf(pill);
    };
  }, [canTrackCursor]);

  const handleImageEnter = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const pill = cursorPillRef.current;
      if (!pill || !canTrackCursor()) {
        return;
      }

      gsap.set(pill, { x: event.clientX, y: event.clientY });
      gsap.to(pill, {
        opacity: 1,
        scale: 1,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    [canTrackCursor]
  );

  const handleImageMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!canTrackCursor()) {
        return;
      }

      cursorQuickRef.current.x?.(event.clientX);
      cursorQuickRef.current.y?.(event.clientY);
    },
    [canTrackCursor]
  );

  const handleImageLeave = useCallback(() => {
    const pill = cursorPillRef.current;
    if (!pill || !canTrackCursor()) {
      return;
    }

    gsap.to(pill, {
      opacity: 0,
      scale: 0.72,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [canTrackCursor]);

  return (
    <section
      ref={sectionRef}
      id={ui.section.id}
      className="relative scroll-mt-20 border-b border-hairline bg-canvas py-24 text-ink sm:py-32 lg:py-36"
    >
      {/* Floating Cursor Pill Overlay (Desktop Fine Pointer Only) */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      >
        <div
          ref={cursorPillRef}
          dir={dir}
          data-testid="work-cursor-pill"
          className="absolute start-0 top-0 hidden items-center gap-1.5 rounded-full border border-white/15 bg-finale/95 px-4 py-2 font-mono text-[11px] font-medium text-finale-ink opacity-0 shadow-xl backdrop-blur-md will-change-transform md:inline-flex ltr:tracking-[0.14em] rtl:tracking-normal"
        >
          <span>{tWork("cursorView")}</span>
          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Monumental Editorial Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-12 text-start md:flex-row md:items-end md:pb-16">
          <h2 className="text-[clamp(3.25rem,8vw,7rem)] font-medium text-ink ltr:leading-[0.95] ltr:tracking-[-0.04em] rtl:leading-[1.12] rtl:tracking-normal">
            {tWork("heading")}
          </h2>

          <p className="max-w-xs font-mono text-xs leading-relaxed text-ink-muted md:pb-2 ltr:uppercase ltr:tracking-[0.12em] rtl:tracking-normal">
            {tWork("caption")}
          </p>
        </div>

        {/* Asymmetric Staggered 5-Project Visual Showcase Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2 md:pb-12 lg:gap-x-12 lg:gap-y-20"
        >
          {projects.map((project, index) => (
            <WorkGalleryCard
              key={project.slug}
              project={project}
              index={index}
              metaLabel={tWork(`meta.${project.slug}`)}
              fallbackCaption={ui.section.fallbackCaption}
              isFlagship={index === 0}
              isStaggeredEnd={index > 0 && index % 2 === 0}
              reducedMotion={reducedMotion}
              onOpen={openProject}
              onImageEnter={handleImageEnter}
              onImageMove={handleImageMove}
              onImageLeave={handleImageLeave}
              registerCardRefs={registerCardRefs}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
