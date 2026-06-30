import { Card, Stat } from "./ui";
import { CostTrend, CostByAgent } from "./CostChart";

export default function CostPanel({ costs }) {
  const { chart, agents, totals } = costs;
  return (
    <Card
      title="Cost & Token Usage"
      subtitle="Model spend across the agent pipeline · 14 days"
    >
      <div className="mb-4 grid grid-cols-2 gap-4">
        <Stat label="Total spend" value={`$${totals.totalCost}`} />
        <Stat label="Avg / day" value={`$${totals.avgPerDay}`} />
      </div>

      <div className="mb-2 text-[10px] uppercase tracking-wider text-slate-500">
        Daily spend
      </div>
      <CostTrend data={chart} />

      <div className="mb-2 mt-4 text-[10px] uppercase tracking-wider text-slate-500">
        Spend by agent
      </div>
      <CostByAgent data={agents} />
    </Card>
  );
}
