"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { useRef } from "react";
import { sources } from "@/lib/content";
import { flavors } from "@/lib/flavors";
import { ArrowUpRightIcon, PinIcon } from "../showcase/icons";
import { CupMedia, IngredientMedia } from "../site/Media";
import { useSite } from "../site/SiteProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HEADLINE = ["GOOD", "THINGS", "GO", "INTO", "EVERY", "SIP."];

export function SourcesSection() {
  const root = useRef<HTMLElement>(null);
  const { selectFlavor } = useSite();
  const n = sources.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fill]",
          { opacity: 0.12, yPercent: 18 },
          {
            opacity: 1,
            yPercent: 0,
            stagger: 0.15,
            ease: "none",
            scrollTrigger: { trigger: "[data-sources-head]", start: "top 85%", end: "bottom 45%", scrub: 0.6 },
          },
        );

        const items = gsap.utils.toArray<HTMLElement>("[data-stack-item]");
        items.forEach((item, i) => {
          const card = item.querySelector("[data-stack-card]");
          const dim = item.querySelector("[data-dim]");
          const art = item.querySelector("[data-art]");
          gsap.fromTo(
            art,
            { rotate: -28, scale: 0.8 },
            { rotate: 18, scale: 1.06, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } },
          );
          const next = items[i + 1];
          if (!next) return;
          const st = { trigger: next, start: "top bottom", end: "top 15%", scrub: true };
          gsap.to(card, { scale: 0.88 + i * 0.015, ease: "none", scrollTrigger: st });
          gsap.to(dim, { opacity: 0.55, ease: "none", scrollTrigger: st });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="sources" ref={root} className="relative w-full bg-[var(--night)] pt-24 pb-28 text-[var(--cream)] lg:pt-36 lg:pb-40">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div data-sources-head className="grid items-end gap-10 lg:grid-cols-[1fr_minmax(260px,340px)]">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] uppercase opacity-60">
              <span>03</span>
              <span className="h-px w-10 bg-current" />
              Sourced, not stocked
            </p>
            <h2 className="max-w-[12ch] font-display text-[clamp(3.8rem,10vw,10.5rem)] leading-[0.86] tracking-tight">
              {HEADLINE.map((w, i) => (
                <span
                  key={w}
                  data-fill
                  className={`mr-[0.18em] inline-block ${i === HEADLINE.length - 1 ? "text-[var(--accent)]" : ""}`}
                >
                  {w}
                </span>
              ))}
            </h2>
          </div>
          <p className="pb-4 text-lg leading-relaxed text-[var(--cream)]/70">
            Every flavour starts with one hero fruit from one region, picked at its peak and pressed within hours. No
            concentrates. No powders. No shortcuts.
          </p>
        </div>

        <div className="relative mt-16 lg:mt-24">
          {sources.map((s, i) => {
            const fi = flavors.findIndex((f) => f.id === s.flavorId);
            const f = flavors[fi];
            const t = f.theme;
            return (
              <div
                key={s.flavorId}
                data-stack-item
                className="sticky"
                style={{ top: `calc(11vh + ${i * 14}px)`, marginBottom: i === n - 1 ? 0 : "9vh" }}
              >
                <article
                  data-stack-card
                  className="relative grid h-[78svh] min-h-[560px] origin-top grid-rows-[42%_1fr] overflow-hidden rounded-[36px] shadow-[0_-30px_80px_-30px_rgba(0,0,0,0.7)] lg:h-[76vh] lg:min-h-[600px] lg:grid-cols-[1.05fr_1fr] lg:grid-rows-1 lg:rounded-[44px]"
                  style={{ background: t.bg, color: t.ink }}
                >
                  <div className="order-2 flex flex-col justify-between gap-4 p-6 sm:p-8 lg:order-1 lg:p-14">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.25em] uppercase">
                      <span className="opacity-75">
                        {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                      </span>
                      <motion.span
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        className="flex items-center gap-2 rounded-full border border-current/25 px-3 py-1.5 tracking-[0.15em]"
                      >
                        <PinIcon />
                        {s.origin}
                      </motion.span>
                    </div>

                    <div>
                      <h3 className="font-display text-[clamp(3rem,7vw,7.5rem)] leading-[0.85] tracking-tight uppercase">{s.name}</h3>
                      <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed opacity-80 lg:text-lg">{s.line}</p>
                      <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                        {s.facts.map((fact) => (
                          <li key={fact} className="rounded-full border border-current/25 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase">
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none">{s.stat.value}</div>
                        <div className="mt-1 text-[11px] font-semibold tracking-[0.22em] uppercase opacity-70">{s.stat.label}</div>
                      </div>
                      <motion.button
                        type="button"
                        onClick={() => selectFlavor(fi)}
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        whileTap="tap"
                        className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                        style={{ background: t.accent, color: t.onAccent }}
                      >
                        Taste it in {f.name} <ArrowUpRightIcon />
                      </motion.button>
                    </div>
                  </div>

                  <div
                    className="relative order-1 m-3 overflow-hidden rounded-[28px] lg:order-2 lg:rounded-[36px]"
                    style={{ background: `radial-gradient(70% 70% at 50% 45%, color-mix(in oklab, ${t.bg} 70%, white), ${t.deep})` }}
                  >
                    <span
                      aria-hidden
                      className="absolute -bottom-[0.12em] -left-[0.04em] font-display text-[clamp(9rem,22vw,22rem)] leading-none opacity-20"
                      style={{ color: t.ink }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-0 grid place-items-center">
                      <div data-art className="w-[min(58%,420px)] lg:w-[62%]">
                        <IngredientMedia
                          flavor={f}
                          index={s.ingredient}
                          uid={`src-${f.id}`}
                          className="w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)]"
                        />
                      </div>
                    </div>
                    <div className="absolute right-4 bottom-0 h-[44%] lg:right-8 lg:h-[46%]">
                      <CupMedia flavor={f} uid={`src-cup-${f.id}`} className="h-full w-auto translate-y-[8%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]" />
                    </div>
                  </div>

                  <div data-dim className="pointer-events-none absolute inset-0 bg-black opacity-0" />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
