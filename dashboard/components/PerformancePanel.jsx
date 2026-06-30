import { Card, Stat, fmtNum } from "./ui";
import MetricsChart from "./MetricsChart";

export default function PerformancePanel({ metrics }) {
  const { chart, totals } = metrics;
  return (
    <Card
      title="Performance Metrics"
      subtitle="Impressions & engagement · trailing 14 days"
    >
      <div className="mb-4 grid grid-cols-3 gap-4">
        <Stat label="Impressions" value={fmtNum(totals.impressions)} />
        <Stat label="Engagements" value={fmtNum(totals.engagements)} />
        <Stat
          label="Avg engagement rate"
          value={totals.avgEngagementRate}
          suffix="%"
          delta={totals.erDelta}
        />
      </div>
      <MetricsChart data={chart} />
      <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-glow" /> Impressions
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-blue" /> Engagements
        </span>
      </div>
    </Card>
  );
}
