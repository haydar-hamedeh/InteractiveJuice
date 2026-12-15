"use client";

import { animate, motion } from "motion/react";
import { memo, useEffect, useRef, useState } from "react";
import type { Flavor } from "@/lib/flavors";
import { CheckIcon, PlusIcon } from "./icons";

type Option = { label: string; sub?: string; add?: number };

const SIZE: Option[] = [
  { label: "S", sub: "12oz" },
  { label: "M", sub: "16oz", add: 0.75 },
  { label: "L", sub: "20oz", add: 1.25 },
];
const BASE: Option[] = [
  { label: "Classic" },
  { label: "Coconut", add: 0.5 },
  { label: "Oat", add: 0.6 },
  { label: "Almond", add: 0.6 },
];
const ICE: Option[] = [{ label: "Light" }, { label: "Regular" }, { label: "Extra" }];
const SWEET: Option[] = [{ label: "0%" }, { label: "50%" }, { label: "100%" }];
const BOOSTS: Option[] = [
  { label: "Cold foam", add: 0.9 },
  { label: "Plant protein", add: 1.0 },
  { label: "Chia seeds", add: 0.5 },
];

const ease = [0.32, 0.72, 0, 1] as const;

export function AnimatedPrice({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const controls = animate(prev.current, value, {
      duration: 0.7,
      ease,
      onUpdate: (v) => (el.textContent = `$${v.toFixed(2)}`),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value]);
  return (
    <span ref={ref} className={className}>
      ${value.toFixed(2)}
    </span>
  );
}

const Segment = memo(function Segment({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: Option[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 short:mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">{name}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o, i) => {
          const on = i === value;
          return (
            <button
              key={o.label}
              type="button"
              onClick={() => onChange(i)}
              aria-pressed={on}
              className="relative cursor-pointer rounded-full px-3 py-1.5 short:py-1 text-[11px] font-medium transition-colors duration-300 active:scale-95"
              style={{ color: on ? "var(--on-accent)" : "var(--ink)" }}
            >
              {on && (
                <motion.span
                  layoutId={`seg-${name}`}
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                />
              )}
              {!on && <span className="absolute inset-0 rounded-full border border-[var(--ink)]/15" />}
              <span className="relative whitespace-nowrap">
                {o.label}
                {o.sub && <span className="ml-1 opacity-60">{o.sub}</span>}
                {o.add ? <span className="ml-1 opacity-60">+${o.add.toFixed(2)}</span> : null}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
});

export function Customizer({
  flavor,
  onAdd,
}: {
  flavor: Flavor;
  onAdd: (from: DOMRect) => void;
}) {
  const [size, setSize] = useState(1);
  const [base, setBase] = useState(0);
  const [ice, setIce] = useState(1);
  const [sweet, setSweet] = useState(2);
  const [boosts, setBoosts] = useState<boolean[]>([false, false, false]);
  const btn = useRef<HTMLButtonElement>(null);

  const total =
    flavor.price +
    (SIZE[size].add ?? 0) +
    (BASE[base].add ?? 0) +
    boosts.reduce((s, on, i) => s + (on ? BOOSTS[i].add ?? 0 : 0), 0);

  return (
    <div
      data-panel
      className="relative w-full rounded-[28px] border border-white/20 bg-[var(--glass)] p-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)] lg:backdrop-blur-2xl"
    >
      <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5 short:p-4">
        <div className="mb-5 flex items-baseline justify-between gap-3 short:mb-3">
          <h3 className="font-display text-xl uppercase tracking-wide text-[var(--ink)]">Make it yours</h3>
          <span data-panel-name className="truncate text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            {flavor.name}
          </span>
        </div>

        <div className="space-y-4 short:space-y-2.5">
          <Segment name="Size" options={SIZE} value={size} onChange={setSize} />
          <Segment name="Base" options={BASE} value={base} onChange={setBase} />
          <div className="grid grid-cols-2 gap-3">
            <Segment name="Ice" options={ICE} value={ice} onChange={setIce} />
            <Segment name="Sweetness" options={SWEET} value={sweet} onChange={setSweet} />
          </div>

          <fieldset>
            <legend className="mb-2 short:mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Boosts</legend>
            <ul className="space-y-1 short:space-y-0">
              {BOOSTS.map((b, i) => (
                <li key={b.label}>
                  <button
                    type="button"
                    aria-pressed={boosts[i]}
                    onClick={() => setBoosts((p) => p.map((v, j) => (j === i ? !v : v)))}
                    className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 short:py-1 text-left text-xs text-[var(--ink)] transition-colors duration-300 hover:bg-white/10"
                  >
                    <span
                      className="grid size-4 place-items-center rounded-full border transition-colors duration-300"
                      style={{
                        background: boosts[i] ? "var(--accent)" : "transparent",
                        borderColor: boosts[i] ? "var(--accent)" : "color-mix(in oklab, var(--ink) 35%, transparent)",
                        color: "var(--on-accent)",
                      }}
                    >
                      <CheckIcon on={boosts[i]} />
                    </span>
                    <span className="flex-1">{b.label}</span>
                    <span className="text-[var(--muted)]">+${b.add?.toFixed(2)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>

        <motion.button
          ref={btn}
          type="button"
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          onClick={() => btn.current && onAdd(btn.current.getBoundingClientRect())}
          className="group mt-5 short:mt-3 flex w-full cursor-pointer items-center justify-between rounded-full bg-[var(--accent)] py-1.5 pr-1.5 pl-5 text-[var(--on-accent)] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.02 }, tap: { scale: 0.97 } }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <span className="text-sm font-semibold">
            Add to bag · <AnimatedPrice value={total} />
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-[var(--on-accent)] text-[var(--accent)]">
            <PlusIcon />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
