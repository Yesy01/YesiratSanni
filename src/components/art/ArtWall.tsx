"use client";

import { useEffect, useState } from "react";
import { LatticeFieldLayer } from "@/components/art/LatticeFieldLayer";
import { StreamFieldLayer } from "@/components/art/StreamFieldLayer";
import type { ArtVariant } from "@/data/artWalls";

type ArtWallProps = {
  wallId: string;
  className?: string;
  variants: ArtVariant[];
};

function getNextVariantIndex(storageKey: string, total: number) {
  if (typeof window === "undefined" || total <= 1) {
    return 0;
  }

  const previousValue = window.sessionStorage.getItem(storageKey);
  const previousIndex = previousValue ? Number.parseInt(previousValue, 10) : -1;
  const nextIndex = Number.isNaN(previousIndex) ? 0 : (previousIndex + 1) % total;
  window.sessionStorage.setItem(storageKey, String(nextIndex));
  return nextIndex;
}

export function ArtWall({ wallId, className = "", variants }: ArtWallProps) {
  const [variantIndex, setVariantIndex] = useState(0);

  useEffect(() => {
    setVariantIndex(getNextVariantIndex(`art-wall:${wallId}`, variants.length));
  }, [variants.length, wallId]);

  const activeVariant = variants[variantIndex] ?? variants[0];

  if (!activeVariant) {
    return null;
  }

  if (activeVariant.kind === "stream-field") {
    return <StreamFieldLayer className={className} {...activeVariant.settings} />;
  }

  if (activeVariant.kind === "lattice-field") {
    return <LatticeFieldLayer className={className} {...activeVariant.settings} />;
  }

  return null;
}
