import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WIKI_CATEGORIES, getCategory } from "@/lib/wiki-content";
import { publicPageMetadata } from "@/lib/site-seo";
import { GuideHero, GuideLink } from "../illustrations";
import { WikiSearch } from "../wiki-search";

export const dynamicParams = false;

export function generateStaticParams() {
  return WIKI_CATEGORIES.map((category) => ({ categorie: category.slug }));
}

interface CategoryPageProps {
  params: Promise<{ categorie: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorie } = await params;
  const category = getCategory(categorie);
  if (!category) return {};
  return publicPageMetadata({
    title: `Wiki — ${category.name}`,
    description: category.description,
    path: `/wiki/${category.slug}`,
  });
}

export default async function WikiCategoryPage({ params }: CategoryPageProps) {
  const { categorie } = await params;
  const category = getCategory(categorie);
  if (!category) notFound();

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <nav aria-label="Fil d'Ariane" className="pb-8">
        <Link
          href="/wiki"
          className="font-tech text-[10px] uppercase tracking-[0.25em] text-steel transition-colors hover:text-bone motion-reduce:transition-none"
        >
          ← Wiki
        </Link>
      </nav>

      <GuideHero
        title={category.name}
        eyebrow={`Wiki · ${category.articles.length} articles`}
        scene={["items", "combat", "economie"].includes(category.slug) ? "forge" : "vallee"}
      >
        <p className="mt-4 text-base leading-relaxed text-bone">{category.description}</p>
        <div className="mt-5">
          <WikiSearch />
        </div>
      </GuideHero>
      <section
        aria-label={`Articles de la catégorie ${category.name}`}
        className="grid gap-4 py-8 md:grid-cols-2"
      >
        {category.articles.map((article) => (
          <GuideLink key={article.slug} category={category} article={article} />
        ))}
      </section>

      <nav aria-label="Autres catégories" className="border-t border-iron-line/60 pt-10">
        <span className="font-tech text-[10px] uppercase tracking-[0.3em] text-steel">
          Autres catégories
        </span>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {WIKI_CATEGORIES.filter((entry) => entry.slug !== category.slug).map((entry) => (
            <Link
              key={entry.slug}
              href={`/wiki/${entry.slug}`}
              className="font-tech text-[11px] uppercase tracking-[0.22em] text-steel transition-colors hover:text-bone motion-reduce:transition-none"
            >
              {entry.name}
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
