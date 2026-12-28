import Link from "next/link";
import { PUBLIC_ITEMS } from "@/lib/items-data";
import { ItemVisual } from "../items/item-visual";

export function ArticleItems({ slug }: { slug: string }) {
  const all = slug === "items-forges";
  const items = all ? PUBLIC_ITEMS : PUBLIC_ITEMS.filter((item) => item.slug === slug);
  if (!items.length) return null;
  return (
    <nav aria-label="Fiches des items" className="space-y-4">
      {all && (
        <Link href="/items" className="text-gold hover:underline">
          Filtrer les items dans le catalogue →
        </Link>
      )}
      <ul className={all ? "grid gap-2 sm:grid-cols-2 xl:grid-cols-3" : ""}>
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              className="flex h-full items-center gap-3 border border-iron-line/20 bg-iron p-3 hover:border-gold"
              href={`/items/${item.slug}`}
            >
              <ItemVisual item={item} size={all ? 48 : 80} />
              <span className="font-display font-semibold">
                {all ? item.name : "Voir la fiche · " + item.name}
                {item.slug === "statio-lytras" && (
                  <span className="block font-sans text-xs font-normal text-steel">
                    Pictogramme de vol
                  </span>
                )}
              </span>
              <span aria-hidden className="ml-auto text-gold">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
