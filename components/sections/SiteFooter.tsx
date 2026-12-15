"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { BRAND } from "@/lib/flavors";
import { ArrowIcon, ArrowUpRightIcon } from "../showcase/icons";
import { useSite } from "../site/SiteProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

const COLS = [
  { title: "Visit", items: ["Pop-up bars across the city", "Mon – Sun · 7am – 7pm"] },
  { title: "Explore", items: ["Our Juices", "Ingredients", "Our Story", "Gift cards"] },
  { title: "Follow", items: ["Instagram", "TikTok", "Pinterest"], external: true },
];

export function SiteFooter() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSite();
  const [joined, setJoined] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cta-char]",
          { yPercent: 110 },
          {
            yPercent: 0,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: { trigger: "[data-cta]", start: "top 95%", end: "top 45%", scrub: 0.7 },
          },
        );
        gsap.fromTo(
          "[data-brand-char]",
          { yPercent: 100 },
          {
            yPercent: 0,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: "[data-brand]", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative w-full overflow-hidden text-[var(--ink)]" style={{ background: "linear-gradient(180deg, var(--bg), var(--deep))" }}>
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1500px] px-5 pt-24 lg:px-10 lg:pt-32">
        <div data-cta className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <h2 className="font-display text-[clamp(4.5rem,13vw,13rem)] leading-[0.82] tracking-tight" aria-label="Thirsty yet?">
            {["THIRSTY", "YET?"].map((w) => (
              <span key={w} className="block overflow-hidden pt-[0.05em]" aria-hidden>
                {w.split("").map((c, k) => (
                  <span key={k} data-cta-char className="inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <div className="flex flex-wrap items-center gap-4 pb-4">
            <Magnetic>
              <motion.button
                type="button"
                onClick={() => scrollTo("#menu")}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileTap="tap"
                className="flex cursor-pointer items-center gap-3 rounded-full bg-[var(--accent)] py-2 pr-2 pl-7 text-base font-semibold text-[var(--on-accent)] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]"
              >
                Order a cup
                <span className="grid size-11 place-items-center rounded-full bg-[var(--on-accent)] text-[var(--accent)]">
                  <ArrowIcon />
                </span>
              </motion.button>
            </Magnetic>
            <motion.button
              type="button"
              onClick={() => scrollTo(0)}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="tap"
              className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--ink)]/30 px-6 py-4 text-base font-semibold transition-colors duration-300 hover:bg-white/10"
            >
              Change flavour <ArrowUpRightIcon />
            </motion.button>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-[var(--ink)]/20 pt-12 lg:mt-28 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <h3 className="font-serif text-3xl">Fresh drops, first.</h3>
            <p className="mt-2 max-w-[36ch] text-sm text-[var(--muted)]">Seasonal flavours land in your inbox a week before they hit the bar.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
              className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-[var(--ink)]/25 bg-[var(--glass)] p-1.5 pl-5 backdrop-blur-md focus-within:border-[var(--ink)]/60"
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                disabled={joined}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--ink)]/45"
              />
              <motion.button
                type="submit"
                disabled={joined}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileTap="tap"
                className="relative h-10 cursor-pointer overflow-hidden rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={joined ? "done" : "join"}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    className="block"
                  >
                    {joined ? "You're in ✓" : "Join"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </form>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[var(--muted)]">{c.title}</h4>
              <ul className="mt-5 space-y-3">
                {c.items.map((it) => (
                  <li key={it}>
                    {c.title === "Visit" ? (
                      <span className="text-[15px]">{it}</span>
                    ) : (
                      <motion.a
                        href="#"
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        whileTap="tap"
                        className="group inline-flex items-center gap-1.5 text-[15px]"
                      >
                        <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:after:scale-x-100">
                          {it}
                        </span>
                        {c.external && <ArrowUpRightIcon size={13} />}
                      </motion.a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div data-brand className="mt-16 flex justify-center overflow-hidden lg:mt-24" aria-hidden>
          {BRAND.split("").map((c, i) => (
            <span key={i} data-brand-char className="inline-block">
              <motion.span
                whileHover={{ y: "-12%", transition: { type: "spring", stiffness: 400, damping: 12 } }}
                className="inline-block cursor-default font-display text-[31vw] leading-[0.8] tracking-[-0.01em] select-none lg:text-[min(31vw,30rem)]"
              >
                {c}
              </motion.span>
            </span>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[var(--ink)]/20 py-6 text-xs text-[var(--muted)] sm:flex-row">
          <span>
            © 2026 {BRAND}. Pressed with care.
          </span>
          <span className="flex gap-6">
            <a href="#" className="hover:text-[var(--ink)]">
              Privacy
            </a>
            <a href="#" className="hover:text-[var(--ink)]">
              Terms
            </a>
            <a href="#" className="hover:text-[var(--ink)]">
              Accessibility
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
