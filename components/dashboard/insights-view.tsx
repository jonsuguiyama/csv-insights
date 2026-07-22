import { StatTile } from "@/components/charts/stat-tile";
import { CategoryBarChart } from "@/components/charts/category-bar-chart";
import { TrendLineChart } from "@/components/charts/trend-line-chart";
import type { CsvInsights } from "@/types/csv";

export function InsightsView({ insights }: { insights: CsvInsights }) {
  const hasBothCharts = Boolean(
    insights.categoryBreakdown && insights.timeSeries
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {insights.stats.map((stat) => (
          <StatTile key={stat.label} {...stat} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {insights.categoryBreakdown && (
          <div className={hasBothCharts ? undefined : "lg:col-span-2"}>
            <CategoryBarChart
              title={insights.categoryBreakdown.title}
              data={insights.categoryBreakdown.data}
            />
          </div>
        )}
        {insights.timeSeries && (
          <div className={hasBothCharts ? undefined : "lg:col-span-2"}>
            <TrendLineChart
              title={insights.timeSeries.title}
              data={insights.timeSeries.data}
            />
          </div>
        )}
      </div>
    </div>
  );
}
