"use client";

import { CantaleChart, rankingBarOption } from "@/components/charts/cantale-chart";

type Row = { username: string; value: number };

export function StatsCharts({
  playtime,
  cantox,
}: {
  playtime: Row[] | null;
  cantox: Row[] | null;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ChartCard title="Temps de jeu" rows={playtime} series="Secondes" />
      <ChartCard title="Cantox" rows={cantox} series="Cantox" />
    </div>
  );
}

function ChartCard({
  title,
  rows,
  series,
}: {
  title: string;
  rows: Row[] | null;
  series: string;
}) {
  if (rows === null) {
    return (
      <div className="border border-iron-line bg-iron p-6">
        <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
          Top 10 — {title}
        </span>
        <p className="mt-6 text-sm text-steel">Données indisponibles.</p>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="border border-iron-line bg-iron p-6">
        <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
          Top 10 — {title}
        </span>
        <p className="mt-6 text-sm text-steel">Aucune donnée mesurée pour l&apos;instant.</p>
      </div>
    );
  }

  return (
    <div className="border border-iron-line bg-iron p-6">
      <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
        Top 10 — {title}
      </span>
      <CantaleChart
        option={rankingBarOption(
          rows.map((row) => row.username),
          rows.map((row) => row.value),
          series,
        )}
        label={`Top 10 ${title}`}
        className="mt-4 h-72 w-full"
      />
    </div>
  );
}
