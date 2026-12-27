"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate, stagger, splitText } from "animejs";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Anime.js splitText sur les titres de page, hors hero CANTALE. */
export function TitleMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const titles = Array.from(
      document.querySelectorAll<HTMLElement>("main h1, main h2.font-display"),
    ).filter(
      (node) =>
        !node.closest(".hero-keep") &&
        !node.classList.contains("split-parent") &&
        !node.dataset.noSplit,
    );

    const splits = titles.map((node) =>
      splitText(node, {
        chars: { wrap: "clip" },
      }),
    );

    const animations = splits.map((split) =>
      animate(split.chars, {
        y: ["110%", "0%"],
        opacity: [0, 1],
        duration: 550,
        delay: stagger(21),
        ease: "out(3)",
      }),
    );

    return () => {
      animations.forEach((animation) => animation.revert());
      splits.forEach((split) => split.revert());
    };
  }, [pathname]);

  return null;
}
