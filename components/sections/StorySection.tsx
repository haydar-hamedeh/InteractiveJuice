"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { stats } from "@/lib/content";
import { BRAND } from "@/lib/flavors";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QUOTE: { text: string; em?: boolean }[] = [
  { text: "A juice is more than a recipe." },
  { text: "It's a few quiet minutes", em: true },
  { text: "that taste like somewhere else." },
];

export function StorySection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-qw]",
          { opacity: 0.1 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: "[data-quote]", start: "top 80%", end: "bottom 50%", scrub: 0.5 },
          },
        );
        gsap.from("[data-story-aside] > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-quote]", start: "top 70%" },
        });
        gsap.to("[data-badge]", {
          rotate: 360,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = "0";
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(obj, {
              v: end,
              duration: end === 0 ? 0.01 : 1.8,
              ease: "expo.out",
              onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className="relative w-full overflow-hidden bg-[var(--cream)] py-24 text-[var(--cocoa)] lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[180px_1fr_300px] lg:gap-14">
          <div className="flex items-start justify-between lg:flex-col">
            <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] uppercase opacity-70">
              <span>04</span>
              <span className="h-px w-10 bg-current" />
              The press
            </p>
            <div data-badge className="relative size-28 shrink-0 lg:mt-10 lg:size-36">
              <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
                <defs>
                  <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text fontSize="17" letterSpacing="5.2" fill="currentColor" fontFamily="var(--font-anton), sans-serif">
                  <textPath href="#badge-circle">PRESSED FRESH ✦ POURED LOUD ✦ {BRAND} ✦</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-[var(--deep)] text-[var(--cream)] lg:size-14">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M7 20h10" />
                  <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                  <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                  <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
                </svg>
              </span>
            </div>
          </div>

          <blockquote data-quote className="font-serif text-[clamp(2.4rem,5.2vw,5.2rem)] leading-[1.02] tracking-[-0.01em]">
            {QUOTE.map((part, pi) => (
              <span key={pi} className={part.em ? "text-[var(--deep)] italic" : undefined}>
                {part.text.split(" ").map((w, wi) => (
                  <span key={wi} data-qw className="inline-block">
                    {w}&nbsp;
                  </span>
                ))}
              </span>
            ))}
          </blockquote>

          <div data-story-aside className="space-y-5 self-end text-[15px] leading-relaxed opacity-80">
            <p>
              {BRAND} started with one press, one market stall and a stubborn idea: juice should taste like the fruit it came from, not
              the factory it passed through.
            </p>
            <p>We still press every cup to order, still sort fruit by hand, and still taste every batch before it pours.</p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 border-t border-[var(--cocoa)]/15 lg:mt-28 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-b border-[var(--cocoa)]/15 py-8 pr-4 lg:border-b-0 lg:py-10 ${i % 2 ? "pl-5 lg:pl-8" : "lg:pl-8 lg:first:pl-0"} ${
                i > 0 ? "lg:border-l" : ""
              } ${i % 2 ? "border-l" : ""}`}
            >
              <p className="font-display text-[clamp(3.4rem,7vw,6.5rem)] leading-none">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-[var(--deep)]">{s.suffix}</span>
              </p>
              <p className="mt-3 text-[11px] font-semibold tracking-[0.22em] uppercase opacity-70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
