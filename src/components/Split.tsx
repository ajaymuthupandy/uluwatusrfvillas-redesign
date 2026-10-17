"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Tone } from "./Footer";
import Reveal from "./Reveal";

const toneClass: Record<Tone, string> = { light: "tone-light", paper: "tone-paper", dark: "tone-dark" };

/**
 * Edge-to-edge image beside a text panel. No outer margins, so stacked Splits form one
 * continuous mosaic. The photograph is revealed by a wipe and drifts slightly against the scroll.
 */
export default function Split({
  image,
  title,
  children,
  reverse = false,
  tone = "light",
  imageClass = "",
  contain = false,
  aside,
  alt,
}: {
  image: string;
  alt?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  reverse?: boolean;
  tone?: Tone;
  imageClass?: string;
  contain?: boolean;
  aside?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce || contain ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <section className={`grid md:grid-cols-2 ${toneClass[tone]}`}>
      <div
        ref={ref}
        className={`relative overflow-hidden ${contain ? "min-h-[440px] md:min-h-[min(60vh,600px)]" : "min-h-[320px] md:min-h-[500px]"} ${reverse ? "md:order-2" : ""}`}
      >
        <motion.div className={`absolute ${contain ? "inset-[clamp(16px,2vw,32px)]" : "inset-0 -inset-y-[8%]"} ${reverse ? "reveal-wipe-left" : "reveal-wipe"}`} style={{ y }}>
          <Image
            src={image}
            alt={alt ?? (typeof title === "string" ? title : "")}
            fill
            sizes={contain ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 75vw, 150vw"}
            className={`${contain ? "object-contain" : "object-cover"} ${imageClass}`}
          />
        </motion.div>
        {aside}
      </div>
      <div className="flex items-center px-[var(--gutter)] py-[clamp(36px,4vw,64px)]">
        <Reveal className="grid max-w-2xl gap-6">
          <h2 className="display-lg">{title}</h2>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
