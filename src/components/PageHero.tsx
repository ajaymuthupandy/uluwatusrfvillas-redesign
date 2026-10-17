"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** Interior pages: the page's name set large along the bottom of its photograph. */
export default function PageHero({
  image,
  title,
  line,
  children,
  position = "center",
  short = false,
}: {
  image: string;
  title: React.ReactNode;
  line?: React.ReactNode;
  children?: React.ReactNode;
  position?: string;
  short?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);

  return (
    <section
      ref={ref}
      className={`relative isolate flex overflow-hidden bg-night text-stone ${short ? "min-h-[56svh]" : "min-h-[78svh] md:min-h-[88svh]"}`}
    >
      <motion.div className="absolute inset-0 -top-[8%] -z-10" style={{ y }}>
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(max-aspect-ratio: 1/1) 160vh, 100vw"
          className="animate-[kenburns_18s_ease-out_forwards] object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-black/35" />
      {/* Extra shade along the bottom, where the title and intro line sit over the busiest part of most photos */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="mt-auto grid w-full gap-6 px-[var(--gutter)] pb-[clamp(24px,4vw,56px)] pt-40 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end">
        <h1 className="hero-title overflow-hidden pb-[0.04em]">
          <span className="rise-in block" style={{ "--delay": "0.1s" } as React.CSSProperties}>
            {title}
          </span>
        </h1>
        {(line || children) && (
          <div className="fade-up grid gap-5" style={{ "--delay": "0.5s" } as React.CSSProperties}>
            {line && <p className="text-[17px] leading-relaxed text-stone/90 md:text-[19px]">{line}</p>}
            {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
