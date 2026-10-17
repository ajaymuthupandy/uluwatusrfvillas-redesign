"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BOOKING_URL, CONTACT, INSTAGRAM_URL, NAV } from "@/lib/site";
import BaliClock from "./BaliClock";

const LOGO = "/images/brand/USV_NEW_LOGO_WHITE.png";

// The five places most people come for; everything else lives in the full menu.
const PRIMARY = [
  { label: "Villas", href: "/villas" },
  { label: "Surf", href: "/surf" },
  { label: "Mana", href: "/restaurant" },
  { label: "Yoga", href: "/yoga" },
  { label: "Weddings", href: "/weddings" },
];

// A photograph for each top-level menu entry, shown beside the list as you move through it.
const MENU_PICTURES: Record<string, string> = {
  Home: "/images/home/1st-hero.jpg",
  Villas: "/images/home/home-CliffFrontVillas-1.jpg",
  Food: "/images/home/tommy-schultz_com-61.jpg",
  Yoga: "/images/home/Yoga-and-surf.jpg",
  Surf: "/images/home/Flawless-waves.jpg",
  Skate: "/images/home/uluwatusurfvillas-skatepark.jpg",
  "Boat Charters": "/images/boat-charters/usv-pagi-bumi-hero.jpg",
  Events: "/images/home/Making-memories.jpg",
  About: "/images/history/BW-scan_16-1920w.jpg",
  News: "/images/home/home-Flow.jpg",
  Contact: "/images/home/surf-paradise-homepage-uluwatusurfvillas-cropped.jpg",
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState("Home");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Slide away while reading downwards, come back the moment the visitor scrolls up.
      const hide = y > 240 && y > lastY.current;
      setHidden(hide);
      // Lets sticky bars further down the page (e.g. the villa filters) sit below the header while it shows.
      document.documentElement.dataset.header = hide ? "hidden" : "shown";
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-stone transition-[background-color,transform] duration-500 ease-[var(--ease-tide)] ${
          scrolled ? "bg-night" : "bg-transparent bg-gradient-to-b from-black/45 to-transparent"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="flex h-[var(--header-h)] items-center gap-8 px-[var(--gutter)]">
          <Link href="/" aria-label="Uluwatu Surf Villas, home" className="shrink-0">
            <Image quality={90} src={LOGO} alt="Uluwatu Surf Villas" width={400} height={126} priority className="h-auto max-h-[34px] w-auto" />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-7">
              {PRIMARY.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative py-2 text-[17px] font-medium transition-colors hover:text-gold ${isActive(item.href) ? "text-gold" : ""}`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-current transition-transform duration-500 ease-[var(--ease-tide)] ${
                        isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-12 items-center gap-3 px-2 text-[17px] font-medium"
            >
              <span className="grid w-6 gap-[6px]" aria-hidden>
                <span className="block h-[1.5px] w-6 bg-current transition-transform duration-300 group-hover:translate-x-1" />
                <span className="block h-[1.5px] w-4 bg-current transition-[width] duration-300 group-hover:w-6" />
              </span>
              Menu
            </button>
            {/* Always visible: on phones a shorter label keeps it beside Menu. */}
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn !min-h-10 !gap-2 !px-4 sm:!min-h-12 sm:!gap-3 sm:!px-6">
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a villa</span>
            </a>
          </div>
        </div>
      </header>

      {/* Full-screen menu: the list on one side, a photograph of wherever the pointer is on the other. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] grid bg-night text-stone lg:grid-cols-[1.1fr_1fr]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex min-h-0 flex-col">
              <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-[var(--gutter)]">
                <Image quality={90} src={LOGO} alt="" width={400} height={126} className="h-auto max-h-[34px] w-auto" />
                <button type="button" onClick={() => setOpen(false)} className="group flex h-12 items-center gap-3 px-2 text-[17px] font-medium">
                  Close
                  <span className="relative block h-5 w-5 transition-transform duration-500 group-hover:rotate-90" aria-hidden>
                    <span className="absolute left-0 top-1/2 h-[1.5px] w-5 rotate-45 bg-current" />
                    <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -rotate-45 bg-current" />
                  </span>
                </button>
              </div>

              <nav aria-label="Site" className="min-h-0 flex-1 overflow-y-auto px-[var(--gutter)] py-6">
                {/* Columns fill top to bottom, so the list reads in the same order as the nav. */}
                <ul className="gap-x-10 sm:columns-2">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.25 + i * 0.04, ease }}
                      onMouseEnter={() => setHover(item.label)}
                      className="break-inside-avoid py-1"
                    >
                      <Link
                        href={item.href}
                        onFocus={() => setHover(item.label)}
                        className={`inline-block font-display text-[clamp(26px,3vw,42px)] leading-[1.05] tracking-[-0.02em] transition-[color,transform] duration-300 hover:translate-x-2 hover:text-gold ${
                          isActive(item.href) ? "text-gold" : ""
                        }`}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <ul className="mb-2 flex flex-wrap gap-x-5">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="inline-block py-1.5 text-[15px] text-stone/75 transition-colors hover:text-gold">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3 bg-abyss px-[var(--gutter)] py-5 text-[15px] text-stone/80">
                <BaliClock />
                <a href={CONTACT.phoneHref} className="hover:text-gold">
                  {CONTACT.phone}
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="hover:text-gold">
                  Instagram
                </a>
                <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn ml-auto">
                  Book a villa
                </a>
              </div>
            </div>

            <div className="relative hidden overflow-hidden lg:block">
              <AnimatePresence initial={false}>
                <motion.div
                  key={hover}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <Image src={MENU_PICTURES[hover] ?? MENU_PICTURES.Home} alt="" fill sizes="(min-width: 1024px) 95vw, 1px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
