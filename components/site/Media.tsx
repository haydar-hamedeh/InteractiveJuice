"use client";

import { useEffect, useState } from "react";
import { cupSrc, ingredientSrc, type Flavor } from "@/lib/flavors";
import { CupArt } from "../showcase/CupArt";
import { IngredientArt } from "../showcase/IngredientArt";

type Status = "pending" | "ok" | "missing";
const cache = new Map<string, Status>();

function useImage(src: string) {
  const [status, setStatus] = useState<Status>(() => cache.get(src) ?? "pending");
  useEffect(() => {
    const known = cache.get(src);
    if (known === "ok") return;
    let alive = true;
    const img = new Image();
    const done = (s: Status) => {
      if (s === "ok") cache.set(src, s);
      if (alive) setStatus(s);
    };
    img.onload = () => done("ok");
    img.onerror = () => done("missing");
    img.src = src;
    return () => {
      alive = false;
    };
  }, [src]);
  return status;
}

export function CupMedia({ flavor, uid, className }: { flavor: Flavor; uid: string; className?: string }) {
  const src = cupSrc(flavor);
  const status = useImage(src);
  if (status === "pending") return <div className={className} />;
  if (status === "missing") return <CupArt flavor={flavor} uid={uid} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={`${flavor.name} cup`} loading="lazy" decoding="async" draggable={false} className={`object-contain ${className ?? ""}`} />;
}

export function IngredientMedia({
  flavor,
  index,
  uid,
  className,
}: {
  flavor: Flavor;
  index: number;
  uid: string;
  className?: string;
}) {
  const item = flavor.ingredients[index];
  const src = ingredientSrc(flavor, item.file);
  const status = useImage(src);
  if (status === "pending") return <div className={className} />;
  if (status === "missing") return <IngredientArt item={item} uid={uid} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" decoding="async" draggable={false} className={`object-contain ${className ?? ""}`} />;
}
