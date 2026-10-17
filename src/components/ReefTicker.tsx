/**
 * The breaks visible from the villas, drifting past like sets rolling in. Pure CSS: the list is
 * doubled so the loop is seamless, and reduced-motion leaves it still.
 */
export default function ReefTicker({ breaks }: { breaks: readonly string[] }) {
  const row = [...breaks, ...breaks];
  return (
    <div className="overflow-hidden" aria-label={`Breaks in front of the villas: ${breaks.join(", ")}`}>
      <ul aria-hidden className="flex w-max animate-[drift_48s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map((b, i) => (
          <li key={i} className="flex items-center whitespace-nowrap font-display !font-[800] uppercase text-[clamp(48px,7vw,112px)] leading-[1.05] !tracking-[-0.035em]">
            {b}
            <svg viewBox="0 0 60 20" className="mx-[0.35em] h-[0.22em] w-[0.66em] text-gold" aria-hidden>
              <path d="M0 14 C 10 2, 20 2, 30 10 S 50 18, 60 6" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
