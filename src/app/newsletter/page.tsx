import type { Metadata } from "next";
import Article from "@/components/Article";
import PageShell from "@/components/PageShell";
import { postBySlug, posts } from "@/content/news";

export const metadata: Metadata = {
  title: "Newsletter Year in Review",
  description: "2022 at Uluwatu Surf Villas: a new skate park and ocean deck, film nights, workshops and endless swell.",
};

export default function NewsletterPage() {
  const post = postBySlug("newsletter-year-in-review")!;
  const i = posts.indexOf(post);
  return (
    <PageShell footerTone="paper">
      <Article post={post} prev={posts[i - 1]} next={posts[i + 1]} />
    </PageShell>
  );
}
