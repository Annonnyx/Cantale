"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

/**
 * Stack motion S1 : Lenis (scroll) + GSAP ScrollTrigger (chorégraphie).
 * Anime.js anime les tracés SVG du labo DA ; le hero utilise React Bits.
 * prefers-reduced-motion : Lenis coupe le lissage (défaut) ; GSAP n'anime pas.
 * La carte Leaflet porte data-lenis-prevent pour garder le zoom natif.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      autoRaf: false,
      // Les ancres #id restent gérées par ScrollStability (offset header).
      anchors: false,
      allowNestedScroll: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      document.documentElement.classList.add("motion-gsap");
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((node) => {
          if (node.classList.contains("reveal-stagger")) {
            gsap.from(node.children, {
              y: 18,
              opacity: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: { trigger: node, start: "top 88%", once: true },
            });
            return;
          }
          gsap.from(node, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 88%", once: true },
          });
        });
      });

      return () => {
        ctx.revert();
        document.documentElement.classList.remove("motion-gsap");
        gsap.ticker.remove(ticker);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
