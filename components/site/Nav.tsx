"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/flavors";
import { BagIcon, SproutIcon } from "../showcase/icons";
import { useSite } from "./SiteProvider";

const LINKS = [
  { label: "Home", href: 0 as const },
  { label: "Our Juices", href: "#menu" },
  { label: "Ingredients", href: "#sources" },
  { label: "Our Story", href: "#story" },
];

export function Nav() {
  const { count, bagRef, scrollTo } = useSite();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header data-nav className="fixed inset-x-0 top-0 z-[80] flex justify-center px-3 pt-3 lg:px-6 lg:pt-5">
      <nav
        className={`flex w-full items-center justify-between rounded-full border px-3 py-2 text-[var(--ink)] transition-[max-width,background-color,border-color,box-shadow,padding] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] lg:px-5 ${
          scrolled
            ? "max-w-[900px] border-white/25 bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            : "max-w-[1420px] border-transparent bg-transparent"
        }`}
      >
        <motion.a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          className="flex items-center gap-2 font-display text-xl tracking-wider"
        >
          <SproutIcon />
          {BRAND}
        </motion.a>

        <ul className="hidden items-center gap-8 text-[13px] font-medium md:flex">
          {LINKS.map((l, i) => (
            <li key={l.label}>
              <a
                href={typeof l.href === "string" ? l.href : "#"}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(l.href);
                }}
                className={`relative py-1 transition-opacity duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.32,0.72,0,1)] hover:after:scale-x-100 ${
                  i === 0 ? "opacity-100" : "opacity-70 hover:opacity-100"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <motion.button
            ref={bagRef}
            type="button"
            aria-label={`Bag, ${count} items`}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap="tap"
            className="relative grid size-10 cursor-pointer place-items-center rounded-full border border-[var(--ink)]/20 transition-colors duration-300 hover:bg-white/10"
          >
            <BagIcon />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key="count"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--on-accent)]"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#menu");
            }}
            className="hidden rounded-full bg-[var(--accent)] px-5 py-2.5 text-[13px] font-semibold text-[var(--on-accent)] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105 active:scale-95 sm:block"
          >
            Order now
          </a>
        </div>
      </nav>
    </header>
  );
}
