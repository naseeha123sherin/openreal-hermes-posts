import { Card, ProgressBar, Badge } from "./ui";

export default function DailyStatus({ status }) {
  const items = [
    { label: "Stages complete", value: `${status.stagesComplete}/${status.stagesTotal}` },
    { label: "Pipeline progress", value: `${status.progress}%` },
    { label: "Today's errors", value: status.errorCount, danger: status.errorCount > 0 },
    { label: "Failed stages", value: status.failed, danger: status.failed > 0 },
  ];
  return (
    <Card
      title="Daily Automation Status"
      subtitle={`Cycle ${status.date} · 1 image + 1 video`}
      action={<Badge status={status.status}>{status.status}</Badge>}
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map((it) => (
          <div key={it.label}>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              {it.label}
            </div>
            <div
              className={`stat-value mt-1 text-2xl font-semibold ${
                it.danger ? "text-rose-300" : "text-slate-50"
              }`}
            >
              {it.value}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-[10px] uppercase tracking-wider text-slate-500">
          <span>Research → Writer → Visual → Creative → Publishing → Review</span>
          <span>{status.progress}%</span>
        </div>
        <ProgressBar value={status.progress} />
      </div>
    </Card>
  );
}
