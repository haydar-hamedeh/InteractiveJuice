"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { Flavor } from "@/lib/flavors";
import { ArrowUpRightIcon, PlusIcon } from "../showcase/icons";
import { CupMedia, IngredientMedia } from "../site/Media";
import { useSite } from "../site/SiteProvider";

const springy = { stiffness: 160, damping: 18, mass: 0.6 };

export function MenuCard({ flavor, index }: { flavor: Flavor; index: number }) {
  const { addToBag, selectFlavor } = useSite();
  const ref = useRef<HTMLElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), springy);
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), springy);
  const t = flavor.theme;

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x);
    py.set(y);
    ref.current.style.setProperty("--mx", `${x * 100}%`);
    ref.current.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1100,
        background: `radial-gradient(120% 90% at 50% 30%, color-mix(in oklab, ${t.bg} 82%, white), ${t.bg} 45%, ${t.deep})`,
        color: t.ink,
      }}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] ring-1 ring-black/5"
    >
      <div className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(500px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.22),transparent_45%)]" />

      <div
        aria-hidden
        className="absolute inset-x-0 top-[9%] text-center font-display text-[clamp(5.5rem,10vw,9.5rem)] leading-[0.8] tracking-tight transition-transform duration-[1.2s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110"
        style={{ color: t.word }}
      >
        {flavor.word}
      </div>

      <div className="absolute top-5 right-5 left-5 z-20 flex items-start justify-between text-[11px] font-semibold tracking-[0.25em] uppercase">
        <span className="opacity-80">{flavor.index}</span>
        <span className="rounded-full px-3 py-1.5 tracking-[0.12em]" style={{ background: t.accent, color: t.onAccent }}>
          ${flavor.price.toFixed(2)}
        </span>
      </div>

      <div className="absolute top-[22%] right-[8%] z-10 w-[20%] transition-transform duration-[1.1s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-[18%] group-hover:-translate-y-[22%] group-hover:rotate-[24deg]">
        <IngredientMedia flavor={flavor} index={0} uid={`menu-${flavor.id}-a`} className="w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)]" />
      </div>
      <div className="absolute top-[52%] left-[6%] z-20 w-[17%] blur-[1px] transition-transform duration-[1.1s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-[25%] group-hover:translate-y-[10%] group-hover:-rotate-[30deg]">
        <IngredientMedia flavor={flavor} index={2} uid={`menu-${flavor.id}-c`} className="w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)]" />
      </div>

      <div className="absolute inset-x-0 top-[16%] bottom-[24%] z-10 flex justify-center transition-transform duration-[1s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-3 group-hover:scale-[1.05] group-hover:-rotate-3">
        <CupMedia flavor={flavor} uid={`menu-${flavor.id}`} className="h-full w-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)]" />
      </div>

      <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-3 rounded-[24px] border border-white/20 bg-white/12 p-4 lg:backdrop-blur-xl" style={{ background: t.glass }}>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold tracking-[0.22em] uppercase opacity-75">{flavor.kicker}</p>
          <h3 className="mt-1 font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none">{flavor.name}</h3>
          <motion.button
            type="button"
            onClick={() => selectFlavor(index)}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap="tap"
            className="mt-2 flex cursor-pointer items-center gap-1 text-[11px] font-semibold tracking-[0.18em] uppercase opacity-80 transition-opacity hover:opacity-100"
          >
            Customize <ArrowUpRightIcon size={13} />
          </motion.button>
        </div>
        <motion.button
          type="button"
          aria-label={`Add ${flavor.name} to bag`}
          onClick={(e) => addToBag(e.currentTarget.getBoundingClientRect(), flavor.liquid.top)}
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.08 }, tap: { scale: 0.92 } }}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)]"
          style={{ background: t.accent, color: t.onAccent }}
        >
          <PlusIcon />
        </motion.button>
      </div>
    </motion.article>
  );
}

export function BuildCard() {
  const { scrollTo } = useSite();
  return (
    <article className="group relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[32px] bg-[var(--cocoa)] p-6 text-[var(--cream)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <div
        aria-hidden
        className="text-outline pointer-events-none absolute inset-x-0 top-[9%] text-center font-display text-[clamp(5.5rem,10vw,9.5rem)] leading-[0.8] opacity-40 transition-opacity duration-700 group-hover:opacity-80"
        style={{ "--stroke": "var(--accent)" } as React.CSSProperties}
      >
        YOURS
      </div>
      <span className="relative text-[11px] font-semibold tracking-[0.25em] uppercase opacity-70">06</span>

      <div className="relative mx-auto grid aspect-square w-[46%] place-items-center">
        <div className="absolute inset-0 animate-[spin_18s_linear_infinite] text-[var(--accent)]" aria-hidden>
          <svg viewBox="0 0 100 100" className="size-full">
            <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
          </svg>
        </div>
        <span className="grid size-[58%] place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:rotate-90">
          <svg viewBox="0 0 24 24" className="size-1/3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M5 12h14M12 5v14" />
          </svg>
        </span>
      </div>

      <div className="relative">
        <h3 className="font-serif text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none">Build your own</h3>
        <p className="mt-2 max-w-[28ch] text-sm opacity-70">Any base, any boost, any sweetness. Poured the way you like it.</p>
        <motion.button
          type="button"
          onClick={() => scrollTo(0)}
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          className="mt-5 flex cursor-pointer items-center gap-2 rounded-full bg-[var(--cream)] px-5 py-3 text-sm font-semibold text-[var(--cocoa)]"
        >
          Start building <ArrowUpRightIcon />
        </motion.button>
      </div>
    </article>
  );
}
