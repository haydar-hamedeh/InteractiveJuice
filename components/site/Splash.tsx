"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { BRAND, cupSrc, flavors, ingredientSmSrc } from "@/lib/flavors";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(useGSAP);

const MIN_MS = 2600;
const FRONT = flavors.map((f) => f.liquid.bottom);
const BACK = flavors.map((f) => f.liquid.top);

const wave = (width: number, period: number, amp: number, base: number, depth: number) => {
  let d = `M0 ${base} Q${period / 4} ${base - amp} ${period / 2} ${base}`;
  for (let x = period; x <= width + 0.1; x += period / 2) d += ` T${x} ${base}`;
  return `${d} V${depth} H0 Z`;
};

const FILL = wave(2000, 250, 16, 0, 420);
const CREST = wave(2000, 500, 44, 50, 140);

const PIECES = [
  { f: 0, file: "a", x: -4, y: -26, s: 1, r: -18 },
  { f: 0, file: "b", x: -6, y: 98, s: 0.9, r: 16 },
  { f: 1, file: "a", x: 24, y: -40, s: 0.8, r: 14 },
  { f: 1, file: "b", x: 22, y: 116, s: 1, r: -20 },
  { f: 2, file: "a", x: 52, y: -46, s: 1, r: -8 },
  { f: 2, file: "b", x: 50, y: 124, s: 0.75, r: 10 },
  { f: 3, file: "a", x: 78, y: -36, s: 0.85, r: 20 },
  { f: 3, file: "b", x: 77, y: 114, s: 0.95, r: -14 },
  { f: 4, file: "a", x: 103, y: -22, s: 1.05, r: -12 },
  { f: 4, file: "b", x: 104, y: 96, s: 0.85, r: 22 },
];

const DROPS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 22),
  off: (i * 13) % 40,
}));

const BUBBLES = Array.from({ length: 12 }, (_, i) => ({ cx: 40 + ((i * 83) % 920), r: 3 + ((i * 5) % 7) }));

const wordProps = {
  x: "500",
  y: "262",
  textAnchor: "middle",
  textLength: "980",
  lengthAdjust: "spacingAndGlyphs",
  className: "font-display",
  fontSize: "300",
} as const;

export function Splash() {
  const root = useRef<HTMLDivElement>(null);
  const { finishIntro, setLocked } = useSite();
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      setLocked(true);

      const done = () => {
        setLocked(false);
        setGone(true);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.3, onStart: finishIntro, onComplete: done });
        return;
      }

      const counter = el.querySelector<HTMLElement>("[data-count]");
      const name = el.querySelector<HTMLElement>("[data-name]");
      const front = el.querySelector<SVGPathElement>("[data-front]");
      const back = el.querySelector<SVGPathElement>("[data-back]");
      const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]", el);
      const frontColor = gsap.utils.interpolate(FRONT);
      const backColor = gsap.utils.interpolate(BACK);
      const progress = { v: 0 };
      let popped = 0;

      gsap.to("[data-slide]", { x: "-=250", duration: 1.6, ease: "none", repeat: -1 });
      gsap.to("[data-slide-back]", { x: "+=250", duration: 2.3, ease: "none", repeat: -1 });
      gsap.to("[data-crest-slide]", { xPercent: -50, duration: 2.2, ease: "none", repeat: -1 });
      gsap.utils.toArray<SVGCircleElement>("[data-bubble]", el).forEach((b, k) => {
        gsap.fromTo(
          b,
          { y: 60, autoAlpha: 0 },
          { y: -260, autoAlpha: 0.9, duration: gsap.utils.random(1.6, 2.8), delay: k * 0.18, ease: "sine.in", repeat: -1 },
        );
      });

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo("[data-word]", { y: 40, autoAlpha: 0, scale: 0.94 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.2 }, 0.1)
        .fromTo("[data-splash-meta]", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.35);

      const pop = () => {
        const p = pieces[popped];
        popped += 1;
        if (!p) return;
        const r = Number(p.dataset.r);
        gsap.fromTo(p, { scale: 0, rotation: r - 90 }, { scale: 1, rotation: r, duration: 0.9, ease: "back.out(2.4)" });
        gsap.to(p.firstElementChild, { y: -12, duration: 1.6 + (popped % 3) * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      };

      const render = () => {
        const t = progress.v / 100;
        if (counter) counter.textContent = String(Math.round(progress.v)).padStart(3, "0");
        gsap.set("[data-level]", { y: 300 - t * 300 });
        front?.setAttribute("fill", frontColor(t));
        back?.setAttribute("fill", backColor(t));
        const idx = Math.min(flavors.length - 1, Math.floor(t * flavors.length));
        if (name && name.textContent !== flavors[idx].name) name.textContent = flavors[idx].name;
        while (popped < pieces.length && t * pieces.length >= popped + 0.6) pop();
      };

      const paths = flavors.flatMap((f) => [cupSrc(f), ...f.ingredients.map((i) => ingredientSmSrc(f, i.file))]);
      const start = performance.now();
      let loaded = 0;
      let exiting = false;

      const exit = () => {
        if (exiting) return;
        exiting = true;
        while (popped < pieces.length) pop();
        const floods = gsap.utils.toArray<HTMLElement>("[data-flood]", el);
        const vh = window.innerHeight;
        const cx = el.clientWidth / 2;
        const cy = vh / 2;
        const center = (p: HTMLElement) => {
          const r = p.getBoundingClientRect();
          return { x: r.left + r.width / 2 - cx, y: r.top + r.height / 2 - cy };
        };

        gsap
          .timeline({ delay: Math.max(0, (MIN_MS - (performance.now() - start)) / 1000) })
          .to("[data-word]", { scale: 1.06, duration: 0.25, ease: "power2.out" }, 0)
          .to("[data-word]", { scale: 0.9, y: -30, autoAlpha: 0, duration: 0.6, ease: "power3.in" }, 0.25)
          .to("[data-splash-meta]", { autoAlpha: 0, y: -10, duration: 0.4, stagger: 0.03, ease: "power2.in" }, 0.1)
          .to(
            pieces,
            {
              x: (_: number, p: HTMLElement) => center(p).x * 1.6,
              y: (_: number, p: HTMLElement) => center(p).y * 1.8 - 120,
              rotation: "+=180",
              scale: 1.5,
              autoAlpha: 0,
              duration: 1.1,
              stagger: 0.025,
              ease: "power3.in",
            },
            0.2,
          )
          .fromTo(floods, { y: 160 }, { y: -vh, duration: 1.1, stagger: 0.14, ease: "expo.inOut" }, 0.35)
          .add(() => {
            gsap.utils.toArray<HTMLElement>("[data-drop]", el).forEach((d) => {
              gsap
                .timeline()
                .fromTo(d, { y: 0, scale: 0.4, autoAlpha: 1 }, { y: -gsap.utils.random(140, 420), scale: 1, duration: 0.45, ease: "power2.out" })
                .to(d, { y: 60, scale: 0.6, autoAlpha: 0, duration: 0.55, ease: "power2.in" });
            });
          }, 0.75)
          .set("[data-splash-base]", { autoAlpha: 0 })
          .set(floods[0], { autoAlpha: 0 })
          .add(finishIntro)
          .to(floods[1], { y: () => -(vh + floods[1].offsetHeight + 160), duration: 1.25, ease: "expo.inOut" })
          .add(done);
      };

      const step = () => {
        loaded += 1;
        gsap.to(progress, {
          v: (loaded / paths.length) * 100,
          duration: 0.7,
          ease: "power2.out",
          overwrite: true,
          onUpdate: render,
          onComplete: () => loaded >= paths.length && exit(),
        });
      };

      paths.forEach((p) => {
        const img = new Image();
        img.src = p;
        img.decode().then(step, step);
      });

      const safety = window.setTimeout(() => {
        loaded = paths.length;
        gsap.to(progress, { v: 100, duration: 0.5, overwrite: true, onUpdate: render, onComplete: exit });
      }, 7000);

      return () => window.clearTimeout(safety);
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div ref={root} role="status" aria-label={`Loading ${BRAND}`} className="fixed inset-0 z-[100] overflow-hidden text-[var(--cocoa)]">
      <div data-splash-base className="absolute inset-0 bg-[var(--cream)]">
        <div className="grain absolute inset-0" />

        <div className="absolute inset-x-5 top-5 flex justify-between text-[11px] font-semibold tracking-[0.28em] uppercase lg:inset-x-10 lg:top-8">
          <span data-splash-meta style={{ opacity: 0 }}>
            {BRAND} © 2026
          </span>
          <span data-splash-meta style={{ opacity: 0 }} className="hidden sm:block">
            Cold-pressed · Made to order
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[min(86vw,1000px,150svh)]">
            <svg data-word viewBox="0 0 1000 300" className="w-full overflow-visible" style={{ opacity: 0 }} aria-hidden>
              <defs>
                <clipPath id="splash-word">
                  <text {...wordProps}>{BRAND}</text>
                </clipPath>
              </defs>
              <g clipPath="url(#splash-word)">
                <g data-level transform="translate(0 300)">
                  <g data-slide-back transform="translate(-500 -12)">
                    <path data-back d={FILL} fill={BACK[0]} />
                  </g>
                  <g data-slide>
                    <path data-front d={FILL} fill={FRONT[0]} />
                  </g>
                  {BUBBLES.map((b, i) => (
                    <circle key={i} data-bubble cx={b.cx} cy={120} r={b.r} fill="#fff" opacity={0} />
                  ))}
                </g>
              </g>
              <text {...wordProps} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke">
                {BRAND}
              </text>
            </svg>

            {PIECES.map((p, i) => (
              <div
                key={i}
                data-piece
                data-r={p.r}
                className="pointer-events-none absolute w-[clamp(46px,8vw,118px)] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "scale(0)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ingredientSmSrc(flavors[p.f], p.file)}
                  alt=""
                  draggable={false}
                  className="w-full drop-shadow-[0_18px_24px_rgba(29,26,22,0.25)]"
                  style={{ scale: String(p.s) }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-6 lg:inset-x-10 lg:bottom-9">
          <div data-splash-meta style={{ opacity: 0 }} className="text-[11px] font-semibold tracking-[0.25em] uppercase">
            <span className="block opacity-60">Now pressing</span>
            <span data-name className="mt-1 block font-serif text-2xl tracking-normal normal-case">
              {flavors[0].name}
            </span>
          </div>
          <span data-splash-meta style={{ opacity: 0 }} className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-none tabular-nums">
            <span data-count>000</span>
            <span className="align-top text-[0.5em]">%</span>
          </span>
        </div>
      </div>

      {[flavors[4].liquid.bottom, flavors[0].theme.bg].map((color, k) => (
        <div
          key={k}
          data-flood
          className="pointer-events-none absolute inset-x-0 top-full h-[125svh]"
          style={{ background: color, transform: "translateY(160px)" }}
          aria-hidden
        >
          <div className="absolute bottom-full left-0 h-[140px] w-full overflow-hidden">
            <svg data-crest-slide viewBox="0 0 2000 140" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[200%]">
              <path d={CREST} fill={color} />
            </svg>
          </div>
          <div className="absolute top-full left-0 h-[140px] w-full overflow-hidden">
            <svg viewBox="0 0 2000 140" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[200%] rotate-180">
              <path d={CREST} fill={color} />
            </svg>
          </div>
          {k === 1 &&
            DROPS.map((d, i) => (
              <span
                key={i}
                data-drop
                className="absolute rounded-full"
                style={{
                  left: `${d.left}%`,
                  bottom: `calc(100% + ${30 + d.off}px)`,
                  width: d.size,
                  height: d.size * 1.15,
                  background: i % 3 === 0 ? flavors[0].liquid.top : color,
                  opacity: 0,
                }}
              />
            ))}
        </div>
      ))}
    </div>
  );
}
