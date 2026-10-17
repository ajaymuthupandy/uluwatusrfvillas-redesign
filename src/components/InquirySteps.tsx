type Step = { text: string; cta?: { label: string; href: string } };

/** The three-step enquiry from the original pages, as three numbered tiles. */
export default function InquirySteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-1.5 md:grid-cols-3">
      {steps.map((s, i) => (
        // Number, text and button stack from the top, so the text lines up across all three tiles
        // whether or not a tile has a button.
        <li key={i} className="grid content-start gap-8 bg-stone/5 p-8 md:min-h-[260px]">
          <span className="font-display text-[64px] leading-none text-gold">{i + 1}</span>
          <div className="grid content-start gap-5">
            <p className="text-[16px] leading-relaxed text-stone/85">{s.text}</p>
            {s.cta && (
              <a href={s.cta.href} target="_blank" rel="noopener" className="btn w-fit">
                {s.cta.label}
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
