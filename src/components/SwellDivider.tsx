/** A heavy gold rule, broken by a swell, used to separate dark sections. */
export default function SwellDivider({ className = "pb-[clamp(28px,3.5vw,56px)]" }: { className?: string }) {
  return (
    <div aria-hidden className={`tone-dark flex items-center gap-[clamp(16px,2vw,32px)] px-[var(--gutter)] text-gold ${className}`}>
      <span className="h-[6px] flex-1 bg-current" />
      <svg viewBox="0 0 120 28" className="h-[clamp(20px,2.3vw,32px)] w-auto shrink-0 overflow-visible fill-none stroke-current" strokeWidth="6" strokeLinecap="round">
        <path d="M4 14c14-14 26-14 38 0s24 14 36 0 24-14 38 0" />
      </svg>
      <span className="h-[6px] flex-1 bg-current" />
    </div>
  );
}
