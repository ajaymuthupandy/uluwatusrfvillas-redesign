/** The whole band is the booking link: one verb, set edge to edge, with the band sized to it. */
export default function BookBand({ href, note, word = "Book" }: { href: string; note: string; word?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group relative isolate flex flex-col overflow-hidden bg-gold px-[var(--gutter)] pt-[var(--gutter)] text-ink transition-colors duration-300 hover:bg-ink hover:text-gold focus-visible:bg-ink focus-visible:text-gold"
    >
      <div className="flex items-start justify-between gap-6">
        <p className="max-w-[24rem] text-[clamp(17px,1.5vw,22px)] leading-snug">{note}</p>
        <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0 transition-transform duration-500 ease-[var(--ease-tide)] group-hover:-translate-y-1 group-hover:translate-x-1 md:h-12 md:w-12" aria-hidden>
          <path d="M12 36 36 12M16 12h20v20" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </div>
      <span className="reveal -ml-[0.04em] mt-4 block whitespace-nowrap font-display text-[clamp(110px,40.5vw,700px)] !font-[800] uppercase leading-[0.8] !tracking-[-0.05em]">
        {word}
      </span>
    </a>
  );
}
