"use client";

import { useCallback, useEffect, useMemo, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProjectScreenshot } from "@/components/case-study/ProjectScreenshot";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  getProjects,
  getProjectsUiCopy,
  type ProjectItem,
} from "@/content/projects";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface SelectedWorkSectionProps {
  locale: Locale;
}

interface CardDomRefs {
  columnEl: HTMLDivElement | null;
  cardEl: HTMLElement | null;
  frameEl: HTMLDivElement | null;
  imageScaleEl: HTMLDivElement | null;
  metaEl: HTMLDivElement | null;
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
  registerCardRefs: (index: number, refs: CardDomRefs) => void;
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
  registerCardRefs,
}: WorkGalleryCardProps) {
  const columnRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imageScaleRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);

  const tiltQuickRef = useRef<{
    rotateX: ((value: number) => gsap.core.Tween) | null;
    rotateY: ((value: number) => gsap.core.Tween) | null;
  }>({ rotateX: null, rotateY: null });

  useEffect(() => {
    registerCardRefs(index, {
      columnEl: columnRef.current,
      cardEl: cardRef.current,
      frameEl: frameRef.current,
      imageScaleEl: imageScaleRef.current,
      metaEl: metaRef.current,
    });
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

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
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
    tiltQuickRef.current.rotateX?.(0);
    tiltQuickRef.current.rotateY?.(0);
  }

  function handleClick() {
    tiltQuickRef.current.rotateX?.(0);
    tiltQuickRef.current.rotateY?.(0);
    trackEvent("project_click", { project_name: project.slug });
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
      <article ref={cardRef} className="min-w-0 will-change-transform">
        <button
          type="button"
          data-cursor="view"
          onClick={handleClick}
          aria-haspopup="dialog"
          className="group block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0D]"
        >
          <div className="[perspective:1200px]">
            <div
              ref={tiltRef}
              className="rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.55)] will-change-transform"
            >
              {/* Full-Bleed Luxury Frame with Clip-Path Curtain Reveal */}
              <div
                ref={frameRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={cn(
                  "relative w-full overflow-hidden rounded-2xl bg-[#141417] ring-1 ring-white/10",
                  isFlagship
                    ? "aspect-[16/9] lg:aspect-[21/9]"
                    : "aspect-[16/10]"
                )}
              >
                <div
                  ref={imageScaleRef}
                  className="h-full w-full will-change-transform"
                >
                  <ProjectScreenshot
                    project={project}
                    fallbackCaption={fallbackCaption}
                    sizes={
                      isFlagship
                        ? "(max-width: 768px) 100vw, 90vw"
                        : "(max-width: 768px) 100vw, 48vw"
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
          </div>

          <div ref={metaRef}>
            <p className="mt-5 font-mono text-[11px] leading-relaxed text-[#A1A1AA] ltr:uppercase ltr:tracking-[0.12em] rtl:tracking-normal">
              {metaLabel}
            </p>

            <div className="mt-2 flex items-center justify-between gap-4">
              <div className="inline-flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="shrink-0 font-mono text-xs font-medium text-[#FAFAFA]/55 tabular-nums transition-colors duration-300 group-hover:text-[#FAFAFA] sm:text-sm">
                  {project.number}
                </span>

                <div className="inline-flex min-w-0 items-center">
                  <span
                    aria-hidden="true"
                    className="inline-flex w-0 shrink-0 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:me-2.5 group-hover:w-6 group-hover:opacity-100 group-focus-visible:me-2.5 group-focus-visible:w-6 group-focus-visible:opacity-100 ltr:-translate-x-2 ltr:group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0"
                  >
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#FAFAFA] rtl:rotate-180" />
                  </span>

                  <h3 className="relative inline-block overflow-hidden text-[clamp(2rem,3.2vw,3rem)] font-bold text-[#FAFAFA] ltr:leading-[1.08] ltr:tracking-[-0.035em] rtl:leading-[1.24] rtl:tracking-normal">
                    <span
                      className={cn(
                        "block truncate text-[#FAFAFA]",
                        !reducedMotion &&
                          "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                      )}
                    >
                      {project.title}
                    </span>
                    {!reducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block truncate text-[#FAFAFA] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                      >
                        {project.title}
                      </span>
                    ) : null}
                  </h3>
                </div>
              </div>

              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#A1A1AA]/70 transition-all duration-300 ease-out group-hover:text-[#FAFAFA] ltr:group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              />
            </div>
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
  const { openProject } = usePortfolioDrawer();
  const { reducedMotion } = useSmoothScroll();

  const heading = tWork("heading");
  const headingWords = useMemo(() => heading.split(" "), [heading]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const headerRuleRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const cardRefsArray = useRef<Array<CardDomRefs | undefined>>([]);

  const registerCardRefs = useCallback((index: number, refs: CardDomRefs) => {
    cardRefsArray.current[index] = refs;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current) {
      return;
    }

    let skewResetCall: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      const getRevealStart = () =>
        window.matchMedia("(max-width: 767px)").matches
          ? "top 96%"
          : "top 88%";

      if (headerRef.current) {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: headerRef.current,
            start: getRevealStart,
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });

        headerTl.fromTo(
          ".work-heading-word",
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
          }
        );

        headerTl.fromTo(
          ".work-header-caption",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.52"
        );

        if (headerRuleRef.current) {
          headerTl.fromTo(
            headerRuleRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.55"
          );
        }
      }

      cardRefsArray.current.forEach((refs) => {
        if (!refs?.cardEl || !refs.frameEl || !refs.imageScaleEl || !refs.metaEl) {
          return;
        }

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: refs.cardEl,
            start: getRevealStart,
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });

        cardTl.fromTo(
          refs.frameEl,
          { clipPath: "inset(12% 0% 0% 0% round 16px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            duration: 0.95,
            ease: "power3.out",
          },
          0
        );

        cardTl.fromTo(
          refs.imageScaleEl,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.15,
            ease: "power3.out",
          },
          0
        );

        cardTl.fromTo(
          refs.metaEl,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.16
        );
      });

      const cardEls = cardRefsArray.current
        .map((refs) => refs?.cardEl)
        .filter((el): el is HTMLElement => el !== null && el !== undefined);

      if (gridRef.current && cardEls.length > 0) {
        const skewSetters = cardEls.map((el) =>
          gsap.quickTo(el, "skewY", {
            duration: 0.45,
            ease: "power3.out",
          })
        );
        const clampSkew = gsap.utils.clamp(-2.5, 2.5);

        const resetSkew = () => {
          skewResetCall?.kill();
          skewResetCall = null;
          skewSetters.forEach((setSkew) => setSkew(0));
        };

        ScrollTrigger.create({
          trigger: gridRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const targetSkew = clampSkew(self.getVelocity() / 380);
            skewSetters.forEach((setSkew) => setSkew(targetSkew));
            skewResetCall?.kill();
            skewResetCall = gsap.delayedCall(0.12, () => {
              skewSetters.forEach((setSkew) => setSkew(0));
            });
          },
          onLeave: resetSkew,
          onLeaveBack: resetSkew,
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!gridRef.current) {
          return;
        }

        cardRefsArray.current.forEach((refs, index) => {
          const colEl = refs?.columnEl;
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

    return () => {
      skewResetCall?.kill();
      ctx.revert();
    };
  }, [locale, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={ui.section.id}
      data-surface="dark"
      className="relative scroll-mt-20 border-b border-white/10 bg-[#0B0B0D] py-24 text-[#FAFAFA] sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Monumental Editorial Header Row */}
        <div ref={headerRef}>
          <div className="flex flex-col justify-between gap-6 text-start md:flex-row md:items-end">
            <h2 className="text-[clamp(3.25rem,8vw,7rem)] font-medium text-[#FAFAFA] ltr:leading-[0.95] ltr:tracking-[-0.04em] rtl:leading-[1.12] rtl:tracking-normal">
              {headingWords.map((word, idx) => (
                <span key={`${idx}-${word}`}>
                  <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <span className="work-heading-word inline-block will-change-transform">
                      {word}
                    </span>
                  </span>
                  {idx < headingWords.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>

            <p className="work-header-caption max-w-xs font-mono text-xs leading-relaxed text-[#A1A1AA] md:pb-2 ltr:uppercase ltr:tracking-[0.12em] rtl:tracking-normal">
              {tWork("caption")}
            </p>
          </div>

          <div
            ref={headerRuleRef}
            aria-hidden="true"
            className="mt-12 h-px w-full origin-left bg-white/15 will-change-transform md:mt-16 rtl:origin-right"
          />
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
              registerCardRefs={registerCardRefs}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
