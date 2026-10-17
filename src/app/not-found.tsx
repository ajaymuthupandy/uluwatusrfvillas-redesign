import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell footerTone="dark">
      <section className="relative isolate flex min-h-[90svh] items-end overflow-hidden bg-night text-stone">
        <Image src="/images/home/Flawless-waves.jpg" alt="" fill priority sizes="(max-aspect-ratio: 1/1) 160vh, 100vw" className="-z-10 object-cover opacity-60" />
        <div className="grid gap-6 px-[var(--gutter)] pb-[var(--section-y)]">
          <h1 className="display-xl">Page not found</h1>
          <p className="lede max-w-md">That address doesn&apos;t exist any more. The villas, the reef and the bowl are all still here.</p>
          <Link href="/" className="btn w-fit">
            Back to the homepage
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
