"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BRAND, cupSrc, cupThumbSrc, flavors, ingredientSmSrc, type Flavor } from "@/lib/flavors";
import { CupArt } from "./CupArt";
import { Customizer } from "./Customizer";
import { useSite } from "../site/SiteProvider";
import { ArrowIcon } from "./icons";
import { IngredientArt } from "./IngredientArt";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Status = "pending" | "ok" | "missing";

const SLOTS = [
  { left: 16, top: 14, size: 9, depth: 0.5, blur: 0, rot: -24, ing: 0, z: 10 },
  { left: 84, top: 10, size: 7, depth: 0.35, blur: 2.5, rot: 18, ing: 2, z: 10 },
  { left: 88, top: 54, size: 11, depth: 0.8, blur: 0, rot: 30, ing: 1, z: 10 },
  { left: 8, top: 58, size: 11, depth: 0.9, blur: 0, rot: -10, ing: 2, z: 10 },
  { left: 2, top: 90, size: 17, depth: 1.5, blur: 6, rot: 12, ing: 1, z: 40 },
  { left: 96, top: 90, size: 15, depth: 1.4, blur: 5, rot: -20, ing: 0, z: 40 },
  { left: 52, top: 2, size: 6, depth: 0.25, blur: 3, rot: 40, ing: 1, z: 5 },
];

const bgFor = (bg: string, deep: string) =>
  `radial-gradient(ellipse 75% 70% at 50% 46%, color-mix(in oklab, ${bg} 80%, white) 0%, ${bg} 42%, ${deep} 100%)`;

const themeVars = (f: Flavor) => ({
  "--bg": f.theme.bg,
  "--deep": f.theme.deep,
  "--ink": f.theme.ink,
  "--accent": f.theme.accent,
  "--muted": f.theme.muted,
  "--glass": f.theme.glass,
  "--on-accent": f.theme.onAccent,
});

function useAssets() {
  const paths = useMemo(
    () => flavors.flatMap((f) => [cupSrc(f), ...f.ingredients.map((i) => ingredientSmSrc(f, i.file))]),
    [],
  );
  const [status, setStatus] = useState<Record<string, Status>>({});
  useEffect(() => {
    let alive = true;
    const settle = (p: string, s: Status) => alive && setStatus((prev) => ({ ...prev, [p]: s }));
    paths.forEach((p) => {
      const img = new Image();
      img.onload = () => settle(p, "ok");
      img.onerror = () => settle(p, "missing");
      img.src = p;
    });
    const t = setTimeout(() => alive && setStatus((prev) => Object.fromEntries(paths.map((p) => [p, prev[p] ?? "missing"]))), 2500);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [paths]);
  const ready = paths.every((p) => status[p] && status[p] !== "pending");
  return { status, ready };
}

export default function FlavorShowcase() {
  const root = useRef<HTMLElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const cur = useRef(0);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const themeRun = useRef(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const site = useSite();
  const { status, ready } = useAssets();
  const go = ready && site.introDone;
  const flavor = flavors[active];
  const n = flavors.length;

  const q = useCallback((sel: string) => gsap.utils.toArray<HTMLElement>(sel, root.current), []);

  useGSAP(
    () => {
      if (!go) return;
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(() => root.current?.querySelectorAll("img").forEach((img) => img.decode().catch(() => {})));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const i = cur.current;

      gsap.set("[data-slot]", { xPercent: -50, yPercent: -50 });
      gsap.set("[data-char]", { yPercent: 115, y: 0 });
      gsap.set("[data-word], [data-cup], [data-fl], [data-copy]", { autoAlpha: 0 });
      gsap.set("[data-word]", { autoAlpha: 1 });

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .to(q(`[data-word="${i}"] [data-char]`), { yPercent: 0, duration: 1.4, stagger: 0.06 }, 0.1)
        .fromTo(
          `[data-cup="${i}"]`,
          { autoAlpha: 0, yPercent: 24, scale: 0.82, filter: "blur(14px)" },
          { autoAlpha: 1, yPercent: 0, scale: 1, filter: "blur(0px)", duration: 1.6 },
          0.2,
        )
        .fromTo(
          `[data-fl="${i}"]`,
          { autoAlpha: 0, scale: 0.2, rotation: -90 },
          { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.4, stagger: 0.06, ease: "back.out(1.6)" },
          0.55,
        )
        .set(`[data-copy="${i}"]`, { autoAlpha: 1 }, 0.3)
        .fromTo(q(`[data-copy="${i}"] [data-tw]`), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.08 }, 0.4)
        .fromTo(q(`[data-copy="${i}"] [data-a]`), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.07 }, 0.5)
        .fromTo("[data-panel-wrap]", { x: 48, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2 }, 0.6)
        .fromTo("[data-rail]", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, 0.75);

      if (reduce) {
        intro.progress(1);
        return;
      }

      const loops = [gsap.to("[data-bob]", { y: -14, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 })];
      q("[data-slot-bob]").forEach((el, k) => {
        loops.push(gsap.to(el, {
          y: gsap.utils.random(-22, -10),
          rotation: gsap.utils.random(-8, 8),
          duration: gsap.utils.random(2.6, 4.4),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: k * 0.2,
        }));
      });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
      });

      if (!window.matchMedia("(pointer: fine)").matches) return;
      const tiltX = gsap.quickTo("[data-tilt]", "rotationY", { duration: 0.9, ease: "power3.out" });
      const tiltY = gsap.quickTo("[data-tilt]", "rotationX", { duration: 0.9, ease: "power3.out" });
      const tiltMove = gsap.quickTo("[data-tilt]", "x", { duration: 0.9, ease: "power3.out" });
      const wordX = gsap.quickTo("[data-words]", "x", { duration: 1.2, ease: "power3.out" });
      const slots = q("[data-slot]").map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
      }));

      const onMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        tiltX(nx * 10);
        tiltY(-ny * 7);
        tiltMove(nx * 16);
        wordX(-nx * 24);
        slots.forEach((s) => {
          s.x(nx * 44 * s.depth);
          s.y(ny * 30 * s.depth);
        });
      };
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    },
    { scope: root, dependencies: [go] },
  );

  const goTo = useCallback(
    (to: number, dirHint?: 1 | -1, origin?: { x: number; y: number }) => {
      const el = root.current;
      const from = cur.current;
      if (!el || !wipe.current || to === from) return;
      tl.current?.progress(1);

      const dir = dirHint ?? (to > from ? 1 : -1);
      const next = flavors[to];
      const rect = el.getBoundingClientRect();
      const ox = origin ? origin.x - rect.left : dir > 0 ? rect.width : 0;
      const oy = origin ? origin.y - rect.top : rect.height * 0.5;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      cur.current = to;
      setActive(to);
      el.querySelectorAll<HTMLElement>("[data-cup], [data-copy]").forEach((n) =>
        n.setAttribute("aria-hidden", String(Number(n.dataset.cup ?? n.dataset.copy) !== to)),
      );

      const vars = themeVars(next);
      const theme = ++themeRun.current;
      const applyTheme = () => {
        const set = (n: Element | null) => {
          if (n instanceof HTMLElement) for (const [k, v] of Object.entries(vars)) n.style.setProperty(k, v);
        };
        set(el);
        set(document.querySelector("[data-nav]"));
        const rest = [...document.querySelectorAll("main > *, body footer")].filter((n) => n !== el);
        const idle = (cb: () => void) =>
          "requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 600 }) : setTimeout(cb, 120);
        const next = () => {
          if (theme !== themeRun.current) return;
          const n = rest.shift();
          if (!n) return set(document.documentElement);
          set(n);
          idle(next);
        };
        idle(next);
      };
      const oldChars = q(`[data-word="${from}"] [data-char]`);
      const newChars = q(`[data-word="${to}"] [data-char]`);
      const oldCopy = `[data-copy="${from}"]`;
      const newCopy = `[data-copy="${to}"]`;

      const t = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.current = t;

      if (reduce) {
        t.add(applyTheme)
          .to([`[data-cup="${from}"]`, `[data-fl="${from}"]`, oldCopy], { autoAlpha: 0, duration: 0.25 })
          .set(oldChars, { yPercent: 115 })
          .set(newChars, { yPercent: 0 })
          .set(q(`${newCopy} [data-a], ${newCopy} [data-tw]`), { y: 0, yPercent: 0, autoAlpha: 1 })
          .to([`[data-cup="${to}"]`, `[data-fl="${to}"]`, newCopy], {
            autoAlpha: 1, x: 0, xPercent: 0, yPercent: 0, scale: 1, rotation: 0, filter: "none", duration: 0.35,
          });
        return;
      }

      const r = Math.hypot(Math.max(ox, rect.width - ox), Math.max(oy, rect.height - oy));
      gsap.set(wipe.current.firstElementChild, {
        width: r * 2,
        height: r * 2,
        left: ox - r,
        top: oy - r,
        background: next.theme.bg,
        scale: 0,
      });
      gsap.set(wipe.current, { autoAlpha: 1 });
      t.to(wipe.current.firstElementChild, { scale: 1, duration: 0.85, ease: "expo.inOut" }, 0)
        .add(applyTheme, 0.85)
        .to(wipe.current, { autoAlpha: 0, duration: 0.4, ease: "power1.out" }, 0.85);

      t.to(oldChars, { yPercent: -115, duration: 0.5, stagger: 0.03, ease: "power3.in" }, 0).fromTo(
        newChars,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.95, stagger: 0.045, ease: "expo.out" },
        0.38,
      );

      t.to(
        `[data-cup="${from}"]`,
        { xPercent: -dir * 48, yPercent: 6, rotation: -dir * 16, scale: 0.72, autoAlpha: 0, duration: 0.55, ease: "power3.in" },
        0,
      ).fromTo(
        `[data-cup="${to}"]`,
        { xPercent: dir * 60, yPercent: 10, rotation: dir * 18, scale: 0.66, autoAlpha: 0 },
        { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.05, ease: "expo.out" },
        0.32,
      );

      SLOTS.forEach((s, k) => {
        const out = s.left < 50 ? -1 : 1;
        t.to(
          q(`[data-slot="${k}"] [data-fl="${from}"]`),
          { x: out * 260 * s.depth, y: -140 * s.depth, rotation: `+=${out * 120}`, scale: 0.5, autoAlpha: 0, duration: 0.55, ease: "power2.in" },
          k * 0.02,
        ).fromTo(
          q(`[data-slot="${k}"] [data-fl="${to}"]`),
          { x: dir * 420 * s.depth, y: 160 * s.depth, rotation: -dir * 140, scale: 0.35, autoAlpha: 0 },
          { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.15, ease: "expo.out" },
          0.4 + k * 0.04,
        );
      });

      t.to(q(`${oldCopy} [data-tw]`), { yPercent: -110, duration: 0.4, stagger: 0.04, ease: "power3.in" }, 0)
        .to(q(`${oldCopy} [data-a]`), { y: -24, autoAlpha: 0, duration: 0.38, stagger: 0.03, ease: "power2.in" }, 0)
        .set(oldCopy, { autoAlpha: 0 }, 0.5)
        .set(newCopy, { autoAlpha: 1 }, 0.42)
        .fromTo(q(`${newCopy} [data-tw]`), { yPercent: 110 }, { yPercent: 0, duration: 0.95, stagger: 0.07, ease: "expo.out" }, 0.45)
        .fromTo(
          q(`${newCopy} [data-a]`),
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.06, ease: "expo.out" },
          0.5,
        );
    },
    [q],
  );

  const step = useCallback(
    (d: 1 | -1, origin?: { x: number; y: number }) => goTo((cur.current + d + n) % n, d, origin),
    [goTo, n],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < window.innerHeight * 0.4) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    site.onSelectFlavor((i) => goTo(i));
    return () => {
      window.removeEventListener("keydown", onKey);
      site.onSelectFlavor(null);
    };
  }, [step, goTo, site]);

  const center = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };


  const onDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
  };

  const asset = (p: string) => status[p] ?? "pending";

  const wordsEl = useMemo(
    () => (
      <div
        data-words
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[9svh] -z-10 flex h-[62svh] items-center justify-center lg:inset-0 lg:h-auto"
      >
        {flavors.map((f, i) => (
          <div
            key={f.id}
            data-word={i}
            className="pre absolute flex overflow-hidden font-display leading-[0.82] whitespace-nowrap select-none [font-size:min(calc(180vw/var(--len)),40svh)] lg:[font-size:min(calc(118vw/var(--len)),46svh)]"
            style={{ color: f.theme.word, "--len": f.word.length } as React.CSSProperties}
          >
            {f.word.split("").map((c, k) => (
              <span key={k} data-char className="inline-block pt-[0.04em] will-change-transform">
                {c}
              </span>
            ))}
          </div>
        ))}
      </div>
    ),
    [],
  );

  const stageEl = useMemo(() => {
    const asset = (p: string) => status[p] ?? "pending";
    return (
      <>
          {SLOTS.map((s, k) => (
            <div
              key={k}
              data-slot={k}
              data-depth={s.depth}
              className="pointer-events-none absolute"
              style={{ left: `${s.left}%`, top: `${s.top}%`, width: `${s.size}vmin`, zIndex: s.z }}
            >
              <div data-slot-bob className="relative aspect-square w-full will-change-transform">
                {flavors.map((f, i) => {
                  const ing = f.ingredients[s.ing];
                  const src = ingredientSmSrc(f, ing.file);
                  const st = asset(src);
                  return (
                    <div
                      key={f.id}
                      data-fl={i}
                      className="pre absolute inset-0 will-change-transform lg:[filter:blur(var(--b))]"
                      style={{ "--b": `${s.blur}px`, rotate: `${s.rot}deg` } as React.CSSProperties}
                    >
                      {st === "ok" && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={src} alt="" draggable={false} decoding="async" className="size-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.25)]" />
                      )}
                      {st === "missing" && (
                        <IngredientArt item={ing} uid={`${f.id}-${k}`} className="size-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.25)]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div data-tilt className="absolute inset-0 z-20" style={{ transformStyle: "preserve-3d" }}>
            <div data-bob className="absolute inset-0">
              {flavors.map((f, i) => {
                const st = asset(cupSrc(f));
                return (
                  <div
                    key={f.id}
                    data-cup={i}
                    aria-hidden={i !== 0}
                    className="pre absolute inset-0 flex items-center justify-center will-change-transform"
                  >
                    {st === "ok" && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cupSrc(f)}
                        alt={`${f.name} cup`}
                        draggable={false}
                        decoding="async"
                        className="h-full max-h-[700px] w-auto object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.35)]"
                      />
                    )}
                    {st === "missing" && (
                      <CupArt flavor={f} uid={`stage-${f.id}`} className="h-[92%] max-h-[640px] w-auto drop-shadow-[0_40px_50px_rgba(0,0,0,0.3)]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
      </>
    );
  }, [status]);

  const copyEl = useMemo(
    () => (
        <div className="relative order-3 grid items-center lg:order-1">
          {flavors.map((f, i) => (
            <div
              key={f.id}
              data-copy={i}
              aria-hidden={i !== 0}
              className="pre col-start-1 row-start-1 py-6 lg:py-0"
              style={{ ...themeVars(f), color: f.theme.ink } as React.CSSProperties}
            >
              <p data-a className="mb-4 flex items-center gap-3 short:mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase">
                <span>{f.index}</span>
                <span className="h-px w-10 bg-current opacity-50" />
                <span className="opacity-80">{f.kicker}</span>
              </p>
              <h2 className="font-serif text-[clamp(3.2rem,6.4vw,6rem)] short:text-[clamp(2.6rem,min(5vw,9svh),5rem)] leading-[0.95] tracking-[-0.01em]">
                {f.name.split(" ").map((w, k) => (
                  <span key={k} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <span data-tw className="inline-block">
                      {w}
                    </span>
                  </span>
                ))}
              </h2>
              <p data-a className="mt-3 font-display text-[clamp(1.3rem,2.2vw,2rem)] short:mt-2 short:text-[clamp(1.1rem,1.8vw,1.6rem)] tracking-wide text-[var(--accent)] uppercase">
                {f.tagline}
              </p>
              <p data-a className="mt-4 max-w-[34ch] short:mt-3 short:text-sm text-[15px] leading-relaxed text-[var(--muted)]">
                {f.description}
              </p>
              <ul data-a className="mt-6 flex flex-wrap gap-2 short:mt-4">
                {f.notes.map((note) => (
                  <li
                    key={note}
                    className="rounded-full border border-[var(--ink)]/25 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase"
                  >
                    {note}
                  </li>
                ))}
              </ul>
              <div data-a className="mt-8 flex items-end gap-3 short:mt-5">
                <span className="text-[11px] tracking-[0.2em] uppercase opacity-70">From</span>
                <span className="font-display text-5xl leading-none short:text-4xl">${f.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
    ),
    [],
  );

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={`${BRAND} flavours`}
      className="relative isolate w-full overflow-hidden text-[var(--ink)] lg:h-[100svh] lg:min-h-[560px]"
    >
      <h1 className="sr-only">{BRAND} — pressed fresh juice and smoothies</h1>

      <div className="absolute inset-0 -z-30" style={{ background: bgFor("var(--bg)", "var(--deep)") }} />
      <div ref={wipe} className="invisible absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute rounded-full will-change-transform" />
      </div>
      <div className="ambient-glow pointer-events-none absolute top-[8%] left-1/2 -z-10 aspect-square w-[min(80vw,900px)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.3),transparent)] will-change-transform lg:top-1/2 lg:-translate-y-1/2" />
      <div className="grain pointer-events-none absolute inset-0 z-50 hidden lg:block" />

      {wordsEl}


      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 px-5 pt-20 pb-10 lg:h-full lg:grid-cols-[minmax(300px,1fr)_minmax(360px,1.15fr)_minmax(300px,1fr)] lg:gap-6 lg:px-10 lg:pt-24 lg:pb-6 short:pt-[5.25rem] short:pb-3">
        <div
          data-stage
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (swipe.current = null)}
          className="relative order-1 h-[58svh] touch-pan-y select-none lg:order-2 lg:mb-28 lg:h-auto short:mb-[5.5rem]"
          style={{ perspective: "1200px" }}
        >
          {stageEl}
        </div>

        {copyEl}

        <div data-panel-wrap className="pre order-4 self-center lg:order-3 lg:w-full lg:max-w-[340px] lg:justify-self-end">
          <Customizer flavor={flavor} onAdd={(r) => site.addToBag(r, flavor.liquid.top)} />
        </div>

        <div
          data-rail
          className="pre order-2 flex flex-col items-center gap-4 pt-2 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-7 lg:z-30 lg:order-none lg:pt-0 short:bottom-3 short:gap-2.5 [&>*]:pointer-events-auto"
        >
          <div className="flex items-center gap-3 sm:gap-5">
            <motion.button
              type="button"
              aria-label="Previous flavour"
              onClick={(e) => step(-1, center(e))}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="tap"
              className="hidden size-11 cursor-pointer place-items-center rounded-full border sm:grid border-[var(--ink)]/25 transition-colors duration-300 hover:bg-white/15"
            >
              <ArrowIcon dir={-1} />
            </motion.button>

            <ul className="relative flex items-center gap-2 [--gap:0.5rem] sm:gap-3 sm:[--gap:0.75rem]" role="tablist" aria-label="Choose a flavour">
              <li
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 size-12 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform sm:size-14 short:size-12"
                style={{ transform: `translateX(calc(${active} * (100% + var(--gap))))` }}
              >
                <span className="absolute -inset-1 rounded-full border-2 border-[var(--ink)]" />
              </li>
              {flavors.map((f, i) => {
                const on = i === active;
                const st = asset(cupSrc(f));
                return (
                  <li key={f.id} role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-label={f.name}
                      onClick={(e) => goTo(i, undefined, center(e))}
                      className="group relative grid size-12 cursor-pointer place-items-center rounded-full sm:size-14 short:size-12"
                    >
                      <span
                        className="relative grid size-full place-items-center overflow-hidden rounded-full shadow-[inset_0_-6px_12px_rgba(0,0,0,0.2),0_8px_18px_-8px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-hover:scale-110"
                        style={{ background: f.theme.bg }}
                      >
                        {st === "ok" && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={cupThumbSrc(f)} alt="" className="mt-3 h-[130%] w-auto object-contain" draggable={false} />
                        )}
                        {st === "missing" && <CupArt flavor={f} uid={`rail-${f.id}`} className="mt-3 h-[125%] w-auto" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <motion.button
              type="button"
              aria-label="Next flavour"
              onClick={(e) => step(1, center(e))}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="tap"
              className="hidden size-11 cursor-pointer place-items-center rounded-full border sm:grid border-[var(--ink)]/25 transition-colors duration-300 hover:bg-white/15"
            >
              <ArrowIcon />
            </motion.button>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.25em]">
            <span className="relative inline-flex h-4 overflow-hidden" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                >
                  {flavor.index}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="relative h-px w-24 bg-[var(--ink)]/25">
              <motion.span
                className="absolute inset-0 origin-left bg-[var(--ink)]"
                initial={false}
                animate={{ scaleX: (active + 1) / n }}
                transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
              />
            </span>
            <span className="opacity-60">{String(n).padStart(2, "0")}</span>
            <span className="hidden opacity-60 sm:inline">· Swipe to explore</span>
          </div>
        </div>
      </div>

    </section>
  );
}
