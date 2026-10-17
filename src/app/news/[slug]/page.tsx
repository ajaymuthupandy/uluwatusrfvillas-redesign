import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import PageShell from "@/components/PageShell";
import { excerpt, postBySlug, posts } from "@/content/news";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  return p ? { title: p.title, description: excerpt(p) } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return (
    <PageShell footerTone="paper">
      <Article post={posts[i]} prev={posts[i - 1]} next={posts[i + 1]} />
    </PageShell>
  );
}
