"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useRef } from "react";
import { promises } from "@/lib/content";
import { flavors } from "@/lib/flavors";
import { Sparkle } from "../showcase/icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div data-track className="flex w-max will-change-transform">
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden>
        {children}
      </div>
    </div>
  );
}

export function FlavorTape() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tracks = gsap.utils.toArray<HTMLElement>("[data-track]");
        const loops = tracks.map((t, i) =>
          i % 2 === 0
            ? gsap.fromTo(t, { xPercent: 0 }, { xPercent: -50, duration: 38 - i * 6, ease: "none", repeat: -1 })
            : gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 30, ease: "none", repeat: -1 }),
        );
        const skew = gsap.quickTo("[data-skew]", "skewX", { duration: 0.6, ease: "power3.out" });

        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(v) / 350);
            loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.25, overwrite: true }));
            loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.2, delay: 0.25, ease: "power2.out" }));
            skew(gsap.utils.clamp(-12, 12, -v / 220));
          },
          onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        });
        loops.forEach((l) => l.pause());

        gsap.fromTo(
          "[data-tape]",
          { rotate: (i: number) => (i === 0 ? -9 : 8), yPercent: 60 },
          {
            rotate: (i: number) => (i === 0 ? -3.5 : 2.5),
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 1 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Our flavours" className="relative w-full overflow-hidden bg-[var(--night)] py-20 lg:py-28">
      <div data-skew className="py-2">
        <Row>
          {flavors.map((f, i) => (
            <Fragment key={f.id}>
              <span
                className={`px-6 font-display text-[clamp(5rem,13vw,13rem)] leading-[0.9] tracking-tight lg:px-10 ${i % 2 ? "text-outline" : ""}`}
                style={{ color: i % 2 ? undefined : f.theme.bg, "--stroke": f.theme.bg } as React.CSSProperties}
              >
                {f.word}
              </span>
              <span className="inline-flex shrink-0 animate-[spin_9s_linear_infinite] text-[var(--accent)]">
                <Sparkle className="size-[clamp(2rem,4vw,4rem)]" />
              </span>
            </Fragment>
          ))}
        </Row>
      </div>

      <div className="relative mt-14 h-[clamp(9rem,16vw,14rem)] lg:mt-20">
        <div
          data-tape
          className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 bg-[var(--cream)] py-4 text-[var(--cocoa)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
        >
          <Row>
            {promises.concat(promises).map((p, i) => (
              <span key={i} className="flex items-center gap-6 px-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] tracking-wide uppercase">
                {p}
                <Sparkle className="size-6 text-[var(--deep)]" />
              </span>
            ))}
          </Row>
        </div>
        <div
          data-tape
          className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 bg-[var(--accent)] py-4 text-[var(--on-accent)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
        >
          <Row>
            {flavors.concat(flavors).map((f, i) => (
              <span key={i} className="flex items-center gap-6 px-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] tracking-wide uppercase">
                {f.name}
                <span className="font-sans text-base font-semibold opacity-70">${f.price.toFixed(2)}</span>
                <Sparkle className="size-6" />
              </span>
            ))}
          </Row>
        </div>
      </div>
    </section>
  );
}
