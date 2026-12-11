"use client";

import Image from "next/image";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { cn } from "cn";

const SLIDES = [
  {
    src: "/images/hero/hero-home.jpg",
    position: "55% 50%",
    label: "Modern home with a pool",
  },
  {
    src: "/images/hero/hero-planning.jpg",
    position: "58% 50%",
    label: "Laptop showing financial charts",
  },
  {
    src: "/images/hero/hero-growth.jpg",
    position: "50% 55%",
    label: "A seedling growing from a pile of coins",
  },
];

const AUTOPLAY_MS = 7000;
const TRANSITION_MS = 1200;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
}

export function HeroSlideshow({
  sizes = "100vw",
  overlay,
}: {
  sizes?: string;
  overlay?: ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  // The extra index is a clone of the first slide used to loop seamlessly.
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (reducedMotion) return;

    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setIndex((current) => (current >= SLIDES.length ? current : current + 1));
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // After sliding onto the cloned first slide, jump back to the real one
  // without a transition so the loop has no visible seam.
  useEffect(() => {
    if (index !== SLIDES.length) return;

    const id = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);

    return () => window.clearTimeout(id);
  }, [index]);

  useEffect(() => {
    if (animate) return;
    const frame = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(frame);
  }, [animate]);

  const activeIndex = index % SLIDES.length;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="flex h-full w-full will-change-transform"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition:
            animate && !reducedMotion
              ? `transform ${TRANSITION_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
              : "none",
        }}
      >
        {[...SLIDES, SLIDES[0]].map((slide, slideIndex) => (
          <div
            key={`${slide.src}-${slideIndex}`}
            className="relative h-full w-full shrink-0"
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={slideIndex === 0}
              loading="eager"
              quality={85}
              sizes={sizes}
              className="object-cover"
              style={{ objectPosition: slide.position }}
            />
          </div>
        ))}
      </div>

      {overlay}

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-2 px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#071a2b]/45 p-1.5 backdrop-blur-sm">
            {SLIDES.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show background image ${slideIndex + 1}: ${slide.label}`}
                aria-current={activeIndex === slideIndex ? "true" : undefined}
                onClick={() => {
                  setAnimate(true);
                  setIndex(slideIndex);
                }}
                className="group flex h-4 w-8 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071a2b]/60"
              >
                <span
                  className={cn(
                    "block h-1.5 w-8 rounded-full transition-colors",
                    activeIndex === slideIndex
                      ? "bg-brand-sky"
                      : "bg-white/40 group-hover:bg-white/70",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
