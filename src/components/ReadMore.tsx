/** Keeps long original copy available without putting walls of text on the page. */
export default function ReadMore({ paragraphs, className = "" }: { paragraphs: string[]; className?: string }) {
  if (!paragraphs.length) return null;
  return (
    <details className={`group ${className}`}>
      <summary className="link-gold inline-block cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Keep reading</span>
        <span className="hidden group-open:inline">Read less</span>
      </summary>
      <div className="mt-5 grid gap-4 text-[15px] leading-[1.8] text-muted">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    </details>
  );
}
