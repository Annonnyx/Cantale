"use client";

import Link from "next/link";
import { Stamp } from "@/components/ui/stamp";
import {
  COURONNE_CATALOG,
  RARITY_LABELS_COURONNES,
  formatCouronnes,
  type CouronneItem,
  type CouronneRarity,
} from "@/lib/shop-catalog";

const RARITY_STYLE: Record<CouronneRarity, string> = {
  commun: "border-steel text-steel-light",
  rare: "border-rare text-rare",
  epique: "border-epique text-epique",
  mythique: "border-mythique text-mythique",
  legendaire: "border-legendaire text-legendaire",
};

function ItemCard({ item }: { item: CouronneItem }) {
  const legendary = item.rarity === "legendaire";
  return (
    <article className={`card-soft flex flex-col gap-3 border bg-iron p-5 ${RARITY_STYLE[item.rarity]}`}>
      <span className="font-tech text-[10px] uppercase tracking-[0.22em]">
        {RARITY_LABELS_COURONNES[item.rarity]}
      </span>
      <h3 className="font-display text-lg font-semibold text-bone">{item.name}</h3>
      <p className="text-sm leading-relaxed text-steel">{item.tagline}</p>
      <p className="mt-auto font-tech text-xs text-bone">
        {legendary || item.priceCouronnes === null
          ? "Ticket d'or"
          : formatCouronnes(item.priceCouronnes)}
      </p>
      <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-steel">
        {legendary ? "Demande staff / Discord" : "Paiement bientôt"}
      </span>
    </article>
  );
}

export function BoutiqueCouronnes() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-32 pt-28 sm:px-8 sm:pt-32">
      <header className="flex flex-col gap-4 pb-14">
        <span className="font-tech text-[10px] uppercase tracking-[0.3em] text-ember-glow">
          Boutique — Couronnes
        </span>
        <h1 className="font-display text-4xl font-semibold leading-[1.05] text-bone sm:text-5xl">
          La boutique
        </h1>
        <Stamp tone="gold" rotation={-2}>
          Paiement bientôt
        </Stamp>
        <p className="max-w-2xl text-base leading-relaxed text-steel">
          Un seul solde de Couronnes. Cosmétiques et confort uniquement. Les Cantox
          ne se vendent jamais. Aucun article ne donne d&apos;avantage PvP ou d&apos;event.
          Les prix en euros des packs restent à trancher — aucun tarif euro n&apos;est
          affiché ici.
        </p>
      </header>

      <section className="grid gap-4 border-t border-iron-line/60 py-10 sm:grid-cols-2 lg:grid-cols-5">
        {(
          [
            ["Commun", "10 Couronnes"],
            ["Rare", "45 Couronnes"],
            ["Épique", "250 Couronnes"],
            ["Mythique", "1 000 Couronnes"],
            ["Légendaire", "Ticket d'or"],
          ] as const
        ).map(([label, price]) => (
          <div key={label} className="border border-iron-line bg-iron p-4">
            <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-steel">{label}</span>
            <p className="mt-2 font-display text-base font-semibold text-bone">{price}</p>
          </div>
        ))}
      </section>

      <section className="reveal reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COURONNE_CATALOG.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </section>

      <section className="mt-14 flex flex-col gap-4 border border-iron-line bg-iron p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-bone">Abonnement confort &amp; pass</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-steel">
          L&apos;abonnement QoL (vol dans ses claims, coffres élargis) et la piste premium
          du pass n&apos;ont pas encore de palier de rareté ni de prix. Un joueur F2P peut
          atteindre le même confort par le prestige. Rien de tout cela n&apos;est un
          avantage de combat.
        </p>
        <Link
          href="/vote"
          className="pressable inline-block w-fit border border-ember px-4 py-2 font-tech text-[11px] uppercase tracking-[0.22em] text-ember-glow hover:bg-ember hover:text-bone"
        >
          Gagner des récompenses en votant
        </Link>
      </section>
    </main>
  );
}

/** Ancien export — le catalogue vies / grades n'est plus rendu. */
export function BoutiqueShop() {
  return <BoutiqueCouronnes />;
}
