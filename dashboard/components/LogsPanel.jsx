import { Card } from "./ui";

const LEVEL = {
  info: "text-slate-400 border-slate-500/20",
  success: "text-emerald-300 border-emerald-400/30",
  warn: "text-amber-300 border-amber-400/30",
  error: "text-rose-300 border-rose-400/30",
};

const TAG = {
  info: "INFO",
  success: "OK",
  warn: "WARN",
  error: "ERR",
};

export default function LogsPanel({ logs }) {
  const errors = logs.entries.filter((e) => e.level === "error").length;
  const warns = logs.entries.filter((e) => e.level === "warn").length;
  return (
    <Card
      title="Logs & Errors"
      subtitle={`Source: ${logs.source}${logs.file ? ` · ${logs.file}` : ""}`}
      action={
        <div className="flex items-center gap-2 text-[10px]">
          <span className="rounded border border-rose-400/30 bg-rose-400/10 px-2 py-0.5 font-semibold text-rose-300">
            {errors} errors
          </span>
          <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-semibold text-amber-300">
            {warns} warns
          </span>
        </div>
      }
    >
      <div className="scroll-thin max-h-[300px] space-y-1 overflow-y-auto font-mono text-[11px]">
        {logs.entries.map((e, i) => (
          <div
            key={e.id ?? i}
            className="flex items-start gap-2 rounded border-l-2 border-cyan-400/10 bg-navy-950/40 px-2 py-1.5"
          >
            <span
              className={`shrink-0 rounded border px-1 text-[9px] font-bold ${
                LEVEL[e.level] || LEVEL.info
              }`}
            >
              {TAG[e.level] || "INFO"}
            </span>
            <span className="shrink-0 text-slate-600">
              {e.ts ? e.ts.replace("T", " ").replace("Z", "").slice(5, 16) : ""}
            </span>
            {e.agent && e.agent !== "log" && (
              <span className="shrink-0 text-cyan-300/70">[{e.agent}]</span>
            )}
            <span className="text-slate-300">{e.message}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
