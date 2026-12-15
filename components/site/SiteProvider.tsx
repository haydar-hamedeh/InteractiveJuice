"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

type Site = {
  count: number;
  bagRef: RefObject<HTMLButtonElement | null>;
  addToBag: (from: DOMRect, color: string) => void;
  selectFlavor: (i: number) => void;
  onSelectFlavor: (fn: ((i: number) => void) | null) => void;
  scrollTo: (target: string | number) => void;
  introDone: boolean;
  finishIntro: () => void;
  setLocked: (locked: boolean) => void;
};

const Ctx = createContext<Site | null>(null);

export const useSite = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside SiteProvider");
  return v;
};

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const bagRef = useRef<HTMLButtonElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const flavorFn = useRef<((i: number) => void) | null>(null);
  const locked = useRef(false);
  const [introDone, setIntroDone] = useState(false);

  const setLocked = useCallback((on: boolean) => {
    locked.current = on;
    document.documentElement.style.overflow = on ? "hidden" : "";
    if (on) lenis.current?.stop();
    else lenis.current?.start();
  }, []);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    lenis.current = l;
    if (locked.current) l.stop();
    l.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    if (lenis.current) lenis.current.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else if (typeof target === "number") window.scrollTo({ top: target });
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const addToBag = useCallback((from: DOMRect, color: string) => {
    const target = bagRef.current?.getBoundingClientRect();
    const d = dot.current;
    if (!target || !d || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount((c) => c + 1);
      return;
    }
    gsap.set(d, {
      x: from.left + from.width / 2,
      y: from.top + from.height / 2,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
      autoAlpha: 1,
      background: color,
    });
    gsap
      .timeline()
      .to(d, { x: target.left + target.width / 2, duration: 0.85, ease: "power1.inOut" }, 0)
      .to(d, { y: target.top + target.height / 2, duration: 0.85, ease: "back.in(1.6)" }, 0)
      .to(d, { scale: 0.35, duration: 0.85, ease: "power2.in" }, 0)
      .set(d, { autoAlpha: 0 })
      .add(() => setCount((c) => c + 1))
      .fromTo(bagRef.current, { scale: 1.3 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  }, []);

  const onSelectFlavor = useCallback((fn: ((i: number) => void) | null) => {
    flavorFn.current = fn;
  }, []);

  const selectFlavor = useCallback(
    (i: number) => {
      scrollTo(0);
      setTimeout(() => flavorFn.current?.(i), lenis.current ? 700 : 0);
    },
    [scrollTo],
  );

  const value = useMemo(
    () => ({ count, bagRef, addToBag, selectFlavor, onSelectFlavor, scrollTo, introDone, finishIntro, setLocked }),
    [count, addToBag, selectFlavor, onSelectFlavor, scrollTo, introDone, finishIntro, setLocked],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none invisible fixed top-0 left-0 z-[90] size-6 rounded-full shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-2 ring-white"
      />
    </Ctx.Provider>
  );
}
