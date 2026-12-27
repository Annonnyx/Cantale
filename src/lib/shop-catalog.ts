/**
 * Catalogue boutique Couronnes — Saison 1.
 *
 * Les raretés sont des paliers d'articles, pas des monnaies séparées.
 * Un seul solde de Couronnes. Jamais de Cantox. Jamais d'avantage PvP / event.
 * Prix en euros : point ouvert CDC §21 — aucun montant euro n'est inventé ici.
 *
 * L'ancien catalogue (grades, vies, clés en EUR) n'est plus la vitrine.
 * Le checkout refuse tout paiement tant que les prix euros ne sont pas tranchés.
 */

export type CouronneRarity = "commun" | "rare" | "epique" | "mythique" | "legendaire";

export type CouronneItem = {
  id: string;
  name: string;
  tagline: string;
  rarity: CouronneRarity;
  /** null = Légendaire, ticket d'or uniquement. */
  priceCouronnes: number | null;
  kind: "cosmetique" | "qol" | "pass";
};

export const RARITY_COURONNES: Record<Exclude<CouronneRarity, "legendaire">, number> = {
  commun: 10,
  rare: 45,
  epique: 250,
  mythique: 1000,
};

export const RARITY_LABELS_COURONNES: Record<CouronneRarity, string> = {
  commun: "Commun",
  rare: "Rare",
  epique: "Épique",
  mythique: "Mythique",
  legendaire: "Légendaire",
};

export const COURONNE_CATALOG: readonly CouronneItem[] = [
  {
    id: "titre-recrue",
    name: "Titre Recrue",
    tagline: "Un titre cosmétique au-dessus du pseudo.",
    rarity: "commun",
    priceCouronnes: 10,
    kind: "cosmetique",
  },
  {
    id: "tag-braise",
    name: "Tag Braise",
    tagline: "Tag de chat cosmétique, sans avantage de jeu.",
    rarity: "rare",
    priceCouronnes: 45,
    kind: "cosmetique",
  },
  {
    id: "aura-forge",
    name: "Aura de forge",
    tagline: "Aura cosmétique visible autour du personnage.",
    rarity: "epique",
    priceCouronnes: 250,
    kind: "cosmetique",
  },
  {
    id: "cape-saison",
    name: "Cape de saison",
    tagline: "Cape cosmétique. Conservée au soft reset.",
    rarity: "mythique",
    priceCouronnes: 1000,
    kind: "cosmetique",
  },
  {
    id: "relique-legendaire",
    name: "Relique de couronne",
    tagline: "Cosmétique Légendaire — demande de ticket d'or, pas d'achat en Couronnes.",
    rarity: "legendaire",
    priceCouronnes: null,
    kind: "cosmetique",
  },
];

/** Checkout historique : plus aucun article EUR. Conservé pour l'API. */
export const SHOP_MAX_LINES = 16;
export const SHOP_MAX_QUANTITY_PER_LINE = 99;

export function findShopEntry(id: string): CouronneItem | undefined {
  return COURONNE_CATALOG.find((entry) => entry.id === id);
}

export function formatCouronnes(value: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(value)} Couronnes`;
}
