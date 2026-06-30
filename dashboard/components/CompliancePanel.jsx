import { Card, Badge } from "./ui";

const SEV = {
  high: "text-rose-300 bg-rose-400/10 border-rose-400/30",
  medium: "text-amber-300 bg-amber-400/10 border-amber-400/30",
  low: "text-sky-300 bg-sky-400/10 border-sky-400/30",
  info: "text-slate-300 bg-slate-400/10 border-slate-400/30",
};

export default function CompliancePanel({ title, subtitle, data }) {
  const { results, summary } = data;
  return (
    <Card
      title={title}
      subtitle={subtitle}
      action={
        <Badge status={summary.status}>
          {summary.passed}/{summary.total} pass
        </Badge>
      }
    >
      <div className="space-y-2">
        {results.map((r) => (
          <div
            key={r.id}
            className="flex items-start gap-3 rounded-lg border border-cyan-400/10 bg-navy-850/40 p-2.5"
          >
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${
                r.passed
                  ? "bg-emerald-400/15 text-emerald-300"
                  : "bg-rose-400/15 text-rose-300"
              }`}
            >
              {r.passed ? "✓" : "✕"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-slate-200">
                  {r.rule}
                </span>
                <span
                  className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${
                    SEV[r.severity] || SEV.info
                  }`}
                >
                  {r.severity}
                </span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-slate-500">
                {r.passed ? r.rationale : r.evidence}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
