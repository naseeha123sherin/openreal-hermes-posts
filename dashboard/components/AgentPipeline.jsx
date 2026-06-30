import { Card, StatusDot, Badge } from "./ui";

const ICONS = {
  Research: "◎",
  Writer: "✎",
  "Visual Prompt": "❖",
  Creative: "▣",
  Publishing: "➤",
  "Performance Review": "📈",
};

function fmtDuration(ms) {
  if (!ms) return "—";
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${s % 60}s`;
}

export default function AgentPipeline({ stages }) {
  return (
    <Card title="Agent Pipeline" subtitle="Six-stage daily content workflow">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {stages.map((s, i) => (
          <div
            key={s.agent_name}
            className="relative rounded-xl border border-cyan-400/10 bg-navy-850/50 p-3.5 transition hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-base text-cyan-200/80">
                {ICONS[s.agent_name] || "●"}
              </span>
              <StatusDot status={s.status} pulse />
            </div>
            <div className="mt-2 text-sm font-medium text-slate-100">
              {s.agent_name}
            </div>
            <div className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">
              Stage {i + 1} · {fmtDuration(s.duration_ms)}
            </div>
            <p className="mt-2 line-clamp-2 text-[11px] leading-snug text-slate-400">
              {s.detail}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
