import type { Metadata } from "next";
import Link from "next/link";
import { PUBLIC_ITEMS } from "@/lib/items-data";
import { publicPageMetadata } from "@/lib/site-seo";
import { GuideHero } from "../wiki/illustrations";
import { ItemsCatalog } from "./items-catalog";

export const metadata: Metadata = publicPageMetadata({
  title: "Items",
  description:
    "Catalogue illustré des items forgés de CANTALE. Compare les outils, découvre la Cantalame, les Statio-Lytras et l’armure du Garde, leurs effets et leur obtention.",
  path: "/items",
});

export default function ItemsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <GuideHero
        title="Items forgés"
        eyebrow={`Saison 1 · ${PUBLIC_ITEMS.length} objets`}
        scene="forge"
      >
        <p className="mt-3 max-w-md text-lg leading-snug text-bone">
          Repère ton équipement, compare ses variantes et découvre comment l’obtenir.
        </p>
        <Link
          href="/wiki/items/caisses-cles"
          className="mt-5 inline-block font-semibold text-[#ffce75] hover:underline"
        >
          Comprendre les caisses et les clés →
        </Link>
      </GuideHero>
      <ItemsCatalog items={PUBLIC_ITEMS} />
    </main>
  );
}
