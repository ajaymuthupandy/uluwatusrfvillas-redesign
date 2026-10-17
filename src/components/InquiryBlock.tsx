import Image from "next/image";

/**
 * An enquiry section with no dead column: a photograph runs the full height on one side,
 * the heading, any notes and the form sit on the other.
 */
export default function InquiryBlock({
  id,
  image,
  title,
  children,
  imagePosition,
}: {
  id?: string;
  image: string;
  title: string;
  children: React.ReactNode;
  /** object-position for the photo, e.g. to keep faces in frame. */
  imagePosition?: string;
}) {
  return (
    <section id={id} className="tone-dark grid scroll-mt-20 lg:grid-cols-[1fr_1.15fr]">
      <div className="relative min-h-[300px] overflow-hidden lg:min-h-0">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="reveal-settle object-cover" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
      </div>
      <div className="grid content-center gap-6 px-[var(--gutter)] py-[clamp(32px,3.5vw,56px)]">
        <h2 className="display-lg">{title}</h2>
        {children}
      </div>
    </section>
  );
}
