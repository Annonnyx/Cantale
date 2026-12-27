import type { Metadata } from "next";
import { emptyStatsPayload, getStatsPayload } from "@/server/repo/stats";
import { StatsDashboard } from "./stats-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Statistiques",
  description:
    "Observatoire Saison 1 de CANTALE : joueurs, mondes, Cantox, Couronnes, royaumes, votes, chat et prestige. Les courbes restent prêtes même sans relevé.",
};

export default async function StatsPage() {
  const data = await getStatsPayload().catch(() => emptyStatsPayload());

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <StatsDashboard data={data} />
    </main>
  );
}
