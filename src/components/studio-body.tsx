"use client";
import { useState, useCallback } from "react";
import StudioHero, { hasSeenStudioIntro } from "@/components/studio-hero";
import StudioHighlights from "@/components/studio-highlights";
import type { ProductItem } from "@/components/products-list";

export default function StudioBody({
  products,
}: {
  products?: readonly ProductItem[];
}) {
  const [revealed, setRevealed] = useState(() => hasSeenStudioIntro());
  const onRevealed = useCallback(() => setRevealed(true), []);

  return (
    <>
      <StudioHero onRevealed={onRevealed} />
      <StudioHighlights revealed={revealed} products={products} />
    </>
  );
}
