import type { Metadata } from "next";
import Link from "next/link";
import { WIKI_CATEGORIES, getAllArticles, getFeaturedArticles } from "@/lib/wiki-content";
import { publicPageMetadata } from "@/lib/site-seo";
import { GuideHero, GuideLink, Pixel } from "./illustrations";
import { WikiSearch } from "./wiki-search";

export const metadata: Metadata = publicPageMetadata({
  title: "Wiki",
  description:
    "Le guide illustré de CANTALE. Retrouve les commandes, les royaumes, les quatre mondes, l’économie, les événements et les items forgés.",
  path: "/wiki",
});

export default function WikiPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <GuideHero eyebrow={`Saison 1 · ${getAllArticles().length} articles`} title="Wiki de CANTALE">
        <div className="mt-6">
          <WikiSearch />
        </div>
        <nav
          className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-bone"
          aria-label="Accès rapides"
        >
          <Link className="hover:underline" href="/wiki/saison/identite-saison-1">
            Bien débuter
          </Link>
          <Link className="hover:underline" href="/wiki/royaumes/creer-gerer-royaume">
            Créer un royaume
          </Link>
          <Link className="hover:underline" href="/items">
            Voir les items →
          </Link>
        </nav>
      </GuideHero>
      <section aria-labelledby="wiki-categories" className="py-10">
        <h2 id="wiki-categories" className="mb-5 font-display text-3xl font-semibold">
          Explorer par thème
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WIKI_CATEGORIES.map((category) => (
            <GuideLink key={category.slug} category={category} />
          ))}
          <Link
            className="flex items-center gap-5 border border-gold/40 bg-linear-to-r from-[#342011] to-iron p-5 hover:border-gold"
            href="/items"
          >
            <Pixel name="pickantaxe_diamond" size={64} />
            <span className="flex flex-col gap-1">
              <span className="font-tech text-xs uppercase tracking-widest text-gold">
                Catalogue
              </span>
              <span className="font-display text-xl font-semibold">Les items en images →</span>
              <span className="text-sm text-steel-light">
                Compare les matériaux et teste les zones de minage.
              </span>
            </span>
          </Link>
        </div>
      </section>
      <section aria-labelledby="wiki-featured">
        <h2 id="wiki-featured" className="mb-5 font-display text-3xl font-semibold">
          Guides à la une
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {getFeaturedArticles().map((ref) => (
            <GuideLink key={ref.article.slug} {...ref} compact />
          ))}
        </div>
      </section>
    </main>
  );
}
