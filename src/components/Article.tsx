import Image from "next/image";
import Link from "next/link";
import { blocks, formatDate, type Post } from "@/content/news";
import { img } from "@/lib/images";

export default function Article({ post, prev, next }: { post: Post; prev?: Post; next?: Post }) {
  const cover = post.cover ? img(post.cover) : null;
  return (
    <>
      <section className="tone-dark grid gap-10 px-[var(--gutter)] pb-[var(--section-y)] pt-32 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div className="grid gap-5">
          <span className="text-[15px] text-gold">{formatDate(post.date)}</span>
          <h1 className="display-lg">{post.title}</h1>
        </div>
        {cover && (
          <div className="relative aspect-[4/3] overflow-hidden bg-abyss">
            <Image src={cover.src} alt={post.title} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        )}
      </section>
      <article className="section tone-light">
        {/* ~65 characters a line at 17px (was ~85) */}
        <div className="mx-auto grid max-w-[620px] gap-5">
          {blocks(post).map((b, i) =>
            b.kind === "heading" ? (
              <h2 key={i} className="display-md mt-8 first:mt-0">
                {b.text}
              </h2>
            ) : b.kind === "note" ? (
              <p key={i} className="italic-line text-[21px] leading-snug text-bronze">
                {b.text}
              </p>
            ) : (
              <p key={i} className="text-[17px] leading-[1.75] text-ink">
                {b.text}
              </p>
            ),
          )}
        </div>
      </article>
      <nav className="tone-paper grid gap-1.5 md:grid-cols-2" aria-label="More stories">
        {[prev, next].map((p, i) =>
          p ? (
            <Link key={p.slug} href={`/news/${p.slug}`} className={`grid gap-2 bg-stone p-8 transition-colors hover:bg-mist ${i ? "md:text-right" : ""}`}>
              <span className="text-[15px] text-muted">{i ? "Older" : "Newer"}</span>
              <span className="font-display text-[22px]">{p.title}</span>
            </Link>
          ) : (
            <Link key={i} href="/news" className={`grid content-center bg-stone p-8 font-display text-[22px] hover:bg-mist ${i ? "md:text-right" : ""}`}>
              All news
            </Link>
          ),
        )}
      </nav>
    </>
  );
}
