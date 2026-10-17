import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import StatusPill from "@/components/StatusPill";

export const metadata: Metadata = {
  title: "Skate Park",
  description: "A two-tone concrete bowl by Motion Skatepark Co. — open to guests daily and to the public Tuesday, Thursday and Saturday afternoons.",
};

const HOURS = [
  { day: "Every day", who: "Guests", time: "9am – 7pm" },
  { day: "Tue · Thu · Sat", who: "Public", time: "3pm – 7pm" },
];

export default function SkatePage() {
  const K = (f: string) => `/images/skate/${f}`;
  return (
    <PageShell footerTone="dark">
      <PageHero image={K("LawrenceN-USV-2208-0470-72dpi.jpg")} title="Skate Park" line="A two-tone concrete bowl with shallow and vert-deepened sections.">
        <StatusPill kind="skate" />
      </PageHero>

      <section className="grid bg-night md:grid-cols-[1.2fr_1fr] md:grid-rows-2">
        <div className="relative min-h-[360px] md:row-span-2">
          <Image src={K("LawrenceN-USV-2208-0020.jpg")} alt="A skater carving the deep end of the bowl" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div className="relative min-h-[260px]">
          <Image src={K("LawrenceN-USV-2208-0460.jpg")} alt="The skate bowl from above during a jam" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="grid grid-cols-2">
          <div className="relative min-h-[220px]">
            <Image src={K("m.yasaeka.jpg")} alt="Skating the bowl" fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
          </div>
          <div className="relative min-h-[220px]">
            <Image src={K("refinping-piping.jpg")} alt="Skating the bowl" fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section tone-dark grid gap-12 lg:grid-cols-2">
        <Reveal className="grid content-start gap-6">
          <h2 className="display-lg">Shallow end to vert</h2>
          <p className="lede max-w-lg">
            A spine, hips, roll-overs and extensions, with smaller hips and rails for younger skaters. Skateboards and helmets are available to borrow.
          </p>
          <p className="text-[15px] text-stone/70">Built by Motion Skatepark Co.</p>
        </Reveal>
        <div className="grid content-start gap-1.5">
          <h3 className="mb-3 font-display text-[26px]">Opening hours</h3>
          {HOURS.map((h) => (
            <div key={h.who} className="grid grid-cols-[1fr_auto] items-center gap-4 bg-stone/5 px-6 py-5">
              <div>
                <p className="font-display text-[22px]">{h.who}</p>
                <p className="text-[15px] text-stone/70">{h.day}</p>
              </div>
              <p className="font-display text-[26px] text-gold">{h.time}</p>
            </div>
          ))}
          <p className="mt-6 text-[16px] text-stone/80">
            The Keris Cup final bowl jam is here on Saturday 7 November.{" "}
            <Link href="/keris-cup" className="link-gold">
              See the programme
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
