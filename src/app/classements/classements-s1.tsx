"use client";

import { useState } from "react";

const BOARDS = [
  {
    id: "pvp",
    label: "PvP",
    score: "Kills warzone, victoires de siège, primes, tournois PvP.",
  },
  {
    id: "build",
    label: "Build",
    score: "Grille staff : originalité, technique, taille, finition — total /100.",
  },
  {
    id: "economie",
    label: "Économie",
    score: "Cantox cumulés banque + membres, hors transferts fictifs.",
  },
  {
    id: "events",
    label: "Events",
    score: "Mini-jeux du soir, events aléatoires, tournois du week-end.",
  },
] as const;

type BoardId = (typeof BOARDS)[number]["id"];

/**
 * Tableaux S1. Les scores live n'existent pas encore : aucun graphique
 * n'est dessiné à zéro (ce serait un chiffre inventé). ECharts prendra
 * le relais dès que /top publiera les quatre boards.
 */
export function ClassementsS1() {
  const [board, setBoard] = useState<BoardId>("pvp");
  const current = BOARDS.find((entry) => entry.id === board) ?? BOARDS[0];

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {BOARDS.map((entry, index) => {
          const active = board === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={active}
              onClick={() => setBoard(entry.id)}
              className={`flex flex-col gap-3 border p-5 text-left ${
                active
                  ? "border-ember bg-iron"
                  : "border-iron-line bg-iron hover:border-steel"
              }`}
            >
              <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
                {String(index + 1).padStart(2, "0")} — Royaume
              </span>
              <span className="font-display text-xl font-semibold text-bone">{entry.label}</span>
              <span className="text-sm leading-relaxed text-steel">{entry.score}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border border-iron-line bg-iron p-6 sm:p-8">
          <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
            {current.label} — tableau
          </span>
          <p className="mt-6 font-display text-2xl font-semibold text-bone">—</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-steel">
            Aucun score de royaume Saison 1 n&apos;est encore consigné. Le graphique
            ECharts s&apos;ouvrira avec `/top`, sans reprendre les anciennes vies ni
            inventer un classement.
          </p>
        </div>
        <div className="flex flex-col gap-4 border border-iron-line bg-iron p-6 sm:p-8">
          <p className="font-display text-xl font-semibold text-bone">
            Le tableau {current.label} s&apos;ouvrira avec la saison.
          </p>
          <p className="text-sm leading-relaxed text-steel">{current.score}</p>
          <p className="text-sm leading-relaxed text-steel">
            Les votes restent un bonus d&apos;ambiance, plafonné à 5&nbsp;% du score.
          </p>
        </div>
      </div>
    </div>
  );
}
