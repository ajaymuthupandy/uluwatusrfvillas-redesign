"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import type { Img } from "@/lib/images";

export default function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: Img[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null;
  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      onIndex((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, go, onClose]);

  if (index === null) return null;
  const current = images[index];

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[80] flex flex-col bg-abyss/95 text-stone" onClick={onClose}>
      <div className="flex h-16 shrink-0 items-center justify-between px-[var(--gutter)] text-[15px] text-stone/70">
        <span>
          {index + 1} / {images.length}
        </span>
        <button type="button" onClick={onClose} className="py-3">
          Close
        </button>
      </div>
      <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
        <Image quality={90} key={current.src} src={current.src} alt={current.alt ?? ""} fill sizes="100vw" className="object-contain" />
        {images.length > 1 && (
          <>
            <button type="button" aria-label="Previous" onClick={() => go(-1)} className="absolute inset-y-0 left-0 w-1/4 cursor-w-resize" />
            <button type="button" aria-label="Next" onClick={() => go(1)} className="absolute inset-y-0 right-0 w-1/4 cursor-e-resize" />
          </>
        )}
      </div>
      <div className="h-6 shrink-0" />
    </div>
  );
}
