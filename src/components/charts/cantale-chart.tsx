"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import { BarChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { EChartsCoreOption } from "echarts/core";

echarts.use([BarChart, GridComponent, TooltipComponent, TitleComponent, CanvasRenderer]);

const CANTALE_THEME = {
  ember: "#9e1b14",
  emberGlow: "#c43328",
  gold: "#d4af37",
  steel: "#6a5a42",
  bone: "#1a140e",
  iron: "#efe4cc",
  line: "#cbb892",
  ash: "#0a0908",
};

type CantaleChartProps = {
  option: EChartsCoreOption;
  className?: string;
  label: string;
};

/** Graphique ECharts aux couleurs Bannière live — pas de thème violet générique. */
export function CantaleChart({ option, className = "", label }: CantaleChartProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const chart = echarts.init(node, undefined, { renderer: "canvas" });
    chart.setOption({
      backgroundColor: "transparent",
      textStyle: { color: CANTALE_THEME.steel, fontFamily: "inherit" },
      ...option,
    });

    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(onResize);
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, [option]);

  return <div ref={ref} role="img" aria-label={label} className={className} />;
}

export function rankingBarOption(
  labels: string[],
  values: number[],
  seriesName: string,
): EChartsCoreOption {
  return {
    tooltip: {
      trigger: "axis",
      backgroundColor: CANTALE_THEME.iron,
      borderColor: CANTALE_THEME.line,
      textStyle: { color: CANTALE_THEME.bone },
    },
    grid: { left: 8, right: 12, top: 16, bottom: 8, containLabel: true },
    xAxis: {
      type: "value",
      axisLabel: { color: CANTALE_THEME.steel },
      splitLine: { lineStyle: { color: CANTALE_THEME.line } },
    },
    yAxis: {
      type: "category",
      data: labels,
      inverse: true,
      axisLabel: { color: CANTALE_THEME.bone },
      axisLine: { lineStyle: { color: CANTALE_THEME.line } },
    },
    series: [
      {
        name: seriesName,
        type: "bar",
        data: values,
        barWidth: 14,
        itemStyle: { color: CANTALE_THEME.ember },
      },
    ],
  };
}

export { CANTALE_THEME };
