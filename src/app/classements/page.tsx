import type { Metadata } from "next";
import { ClassementsS1 } from "./classements-s1";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Classements",
  description:
    "Les quatre classements de royaume de CANTALE Saison 1 : PvP, Build, Économie et Events.",
};

/**
 * Vitrine S1 : quatre boards de royaume. Les scores live arriveront avec le
 * plugin S1 — aucun chiffre n'est inventé ici. L'ancien client joueur
 * (kills / Cantox / vies) reste sur disque, hors vitrine.
 */
export default function ClassementsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <header className="flex flex-col gap-4 pb-14">
        <span className="font-tech text-[10px] uppercase tracking-[0.3em] text-ember-glow">
          Saison 1 — tableaux de royaume
        </span>
        <h1 className="font-display text-4xl font-semibold leading-[1.05] text-bone sm:text-5xl">
          Classements
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-steel">
          Quatre tableaux, quatre façons de peser : PvP, Build, Économie, Events.
          Un bâtisseur, un farmer et un combattant peuvent porter leur royaume.
          Les votes restent un bonus d&apos;ambiance, plafonné à 5&nbsp;% du score.
        </p>
      </header>
      <ClassementsS1 />
    </main>
  );
}
