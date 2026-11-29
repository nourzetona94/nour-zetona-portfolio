"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { cn } from "@/lib/cn";

interface BaseMagneticProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  strength?: number;
  ariaLabel?: string;
}

interface MagneticButtonElementProps extends BaseMagneticProps {
  as?: "button";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

interface MagneticAnchorElementProps extends BaseMagneticProps {
  as: "a";
  href: string;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export type MagneticButtonProps =
  | MagneticButtonElementProps
  | MagneticAnchorElementProps;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className,
    innerClassName,
    strength = 0.32,
    ariaLabel,
  } = props;

  const { reducedMotion } = useSmoothScroll();
  const outerRef = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reducedMotion) {
      return;
    }

    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    let handleMove: ((event: Event) => void) | null = null;
    let handleLeave: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(outer, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(outer, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
      const innerXTo = gsap.quickTo(inner, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const innerYTo = gsap.quickTo(inner, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      handleMove = (event: Event) => {
        if (!(event instanceof PointerEvent)) {
          return;
        }
        const rect = outer.getBoundingClientRect();
        const deltaX = event.clientX - (rect.left + rect.width / 2);
        const deltaY = event.clientY - (rect.top + rect.height / 2);

        xTo(deltaX * strength);
        yTo(deltaY * strength);
        innerXTo(deltaX * strength * 0.45);
        innerYTo(deltaY * strength * 0.45);
      };

      handleLeave = () => {
        gsap.to([outer, inner], {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      };

      outer.addEventListener("pointermove", handleMove);
      outer.addEventListener("pointerleave", handleLeave);
    }, outerRef);

    return () => {
      if (handleMove) {
        outer.removeEventListener("pointermove", handleMove);
      }
      if (handleLeave) {
        outer.removeEventListener("pointerleave", handleLeave);
      }
      ctx.revert();
    };
  }, [reducedMotion, strength]);

  const sharedClassName = cn(
    "relative inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
    className
  );

  if (props.as === "a") {
    return (
      <a
        ref={(node) => {
          outerRef.current = node;
        }}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        aria-label={ariaLabel}
        className={sharedClassName}
      >
        <span
          ref={innerRef}
          className={cn("inline-flex items-center justify-center", innerClassName)}
        >
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        outerRef.current = node;
      }}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      className={sharedClassName}
    >
      <span
        ref={innerRef}
        className={cn("inline-flex items-center justify-center", innerClassName)}
      >
        {children}
      </span>
    </button>
  );
}
