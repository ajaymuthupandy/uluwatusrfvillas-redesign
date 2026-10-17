/**
 * Rises into place as it scrolls into view (CSS scroll timeline, see globals.css). `delay` offsets
 * where in the entry it starts, so siblings arrive one after another. Always visible without support.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Comp = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Comp className={`reveal ${className}`} style={{ "--r0": `${Math.round(delay * 70)}%` } as React.CSSProperties}>
      {children}
    </Comp>
  );
}
