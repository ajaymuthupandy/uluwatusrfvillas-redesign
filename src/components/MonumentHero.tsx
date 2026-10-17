"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { BOOKING_URL } from "@/lib/site";
import SunsetLine from "./SunsetLine";

/**
 * The property film plays muted on a loop behind the first screen. It is our own file in a plain <video>,
 * so there is no player chrome at all: no play, pause or skip buttons, no logo.
 */
export default function MonumentHero({ video, poster }: { video: string; poster: string }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-night text-stone">
      {/* The film, with its poster frame underneath until it loads */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {/* On portrait screens the landscape frame is cropped to full height, so it needs ~1.6× the viewport height in width. */}
        <Image src={poster} alt="" fill priority sizes="(max-aspect-ratio: 1/1) 160vh, 100vw" className="object-cover" />
        {!reduce && (
          <video
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
      {/* Flat neutral scrim so the nav and the panel stay readable over any frame */}
      <div className="absolute inset-0 -z-10 bg-black/30" />

      {/* Sentence (the page's h1), live sunset line and the one action */}
      <div
        style={{ "--delay": "0.9s" } as React.CSSProperties}
        className="fade-up absolute left-[var(--gutter)] right-[var(--gutter)] bottom-[var(--gutter)] grid max-w-[30rem] gap-4 bg-night p-5 sm:left-auto sm:gap-5 sm:p-6 md:p-8"
      >
        <h1 className="text-[clamp(18px,1.7vw,26px)] !font-normal !leading-[1.3] !tracking-normal ![font-variation-settings:normal]">
          <span className="sr-only">Uluwatu Surf Villas: </span>
          Thirty-seven villas on the limestone cliff above Suluban, with our own stairs down to the reef.
        </h1>
        <SunsetLine className="text-[15px] leading-snug text-stone/85 sm:text-[16px]" />
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn w-fit">
          Check availability
        </a>
      </div>
    </section>
  );
}
