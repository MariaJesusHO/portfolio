"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Animated GIF with a still-frame alternative. Renders the still frame on the
 * server and for visitors who prefer reduced motion; everyone else sees the
 * animation, which can be paused and resumed with a visible control.
 */
export function AnimatedFigure({
  src,
  poster,
  alt,
  width,
  height,
  caption,
}: {
  /** Animated GIF. */
  src: string;
  /** Still frame with the same dimensions. */
  poster: string;
  alt: string;
  width: number;
  height: number;
  caption?: React.ReactNode;
}) {
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true, // server render: still frame
  );
  // null = follow the motion preference; true/false = the visitor's choice.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !prefersReduced;

  return (
    <figure className="min-w-0" style={{ maxWidth: width }}>
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--card)]">
        <Image
          src={playing ? src : poster}
          alt={playing ? alt : `${alt} (still frame)`}
          width={width}
          height={height}
          unoptimized
          className="h-auto w-full"
          style={{ imageRendering: "pixelated" }}
        />
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          className="absolute right-2 bottom-2 inline-flex min-h-9 items-center rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--bg)]/90 px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--line-strong)]"
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </div>
      {caption && <figcaption className="t-meta mt-2">{caption}</figcaption>}
    </figure>
  );
}
