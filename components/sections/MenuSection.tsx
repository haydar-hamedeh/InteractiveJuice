"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { flavors } from "@/lib/flavors";
import { BuildCard, MenuCard } from "./MenuCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MenuSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-title-char]",
          { yPercent: 105 },
          {
            yPercent: 0,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: "[data-menu-head]", start: "top 92%", end: "top 45%", scrub: 0.8 },
          },
        );
        gsap.from("[data-menu-intro] > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-menu-head]", start: "top 75%" },
        });
        gsap.set("[data-card]", { autoAlpha: 0 });
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 90, autoAlpha: 0, rotate: 2.5, clipPath: "inset(18% 0% 0% 0% round 32px)" },
              {
                y: 0,
                autoAlpha: 1,
                rotate: 0,
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                duration: 1.3,
                stagger: 0.12,
                ease: "expo.out",
                clearProps: "clipPath",
              },
            ),
        });
        gsap.to("[data-menu-word]", {
          xPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="menu" ref={root} className="relative w-full overflow-hidden bg-[var(--cream)] pt-24 pb-24 text-[var(--cocoa)] lg:pt-32 lg:pb-32">
      <div
        data-menu-word
        aria-hidden
        className="pointer-events-none absolute top-[38%] left-0 font-display text-[28vw] leading-none whitespace-nowrap text-[var(--cocoa)] opacity-[0.035]"
      >
        PRESSED FRESH DAILY
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 lg:px-10">
        <div data-menu-head className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(280px,360px)]">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] uppercase opacity-70">
              <span>02</span>
              <span className="h-px w-10 bg-current" />
              Signature menu
            </p>
            <h2 className="font-display text-[clamp(5.5rem,15vw,15rem)] leading-[0.8] tracking-tight" aria-label="The Menu">
              {["THE", "MENU"].map((w, wi) => (
                <span key={w} className="mr-[0.12em] inline-flex overflow-hidden pt-[0.06em] align-bottom" aria-hidden>
                  {w.split("").map((c, k) => (
                    <span key={k} data-title-char className={`inline-block ${wi === 1 ? "text-[var(--deep)]" : ""}`}>
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>
          <div data-menu-intro className="pb-3">
            <p className="text-lg leading-relaxed opacity-80">
              Five signatures, pressed fresh every morning. Pick one as it is, or make it entirely yours.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[var(--deep)] opacity-60" />
                <span className="relative size-2.5 rounded-full bg-[var(--deep)]" />
              </span>
              Pressing now · ready in 4 min
            </div>
          </div>
        </div>

        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:mt-20 lg:grid-cols-3">
          {flavors.map((f, i) => (
            <div key={f.id} data-card className="w-[80vw] max-w-[420px] shrink-0 snap-center md:w-auto md:max-w-none">
              <MenuCard flavor={f} index={i} />
            </div>
          ))}
          <div data-card className="w-[80vw] max-w-[420px] shrink-0 snap-center md:w-auto md:max-w-none">
            <BuildCard />
          </div>
        </div>
      </div>
    </section>
  );
}
