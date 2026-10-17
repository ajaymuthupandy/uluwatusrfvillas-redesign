"use client";

import Image from "next/image";
import { useState } from "react";

/** YouTube embed that only loads the player once someone presses play. */
export default function VideoPoster({ id, poster, title }: { id: string; poster: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-abyss">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play: ${title}`}>
          <Image src={poster} alt="" fill sizes="100vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-95" />
          <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 group-hover:scale-110">
            <span className="absolute inset-0 rounded-full bg-gold/40 animate-[pulse-ring_2.4s_ease-out_infinite]" />
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden>
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
