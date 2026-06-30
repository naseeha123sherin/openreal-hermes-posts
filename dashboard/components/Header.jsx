import { Badge } from "./ui";

export default function Header({ date, status }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-deep/30 to-navy-800 shadow-glow-cyan">
          <span className="text-lg font-bold tracking-tight text-cyan-glow">OR</span>
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-50">
            OpenReal Marketing Command Center
          </h1>
          <p className="text-xs text-slate-400">
            Hermes / Paperclip automation · institutional content operations
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-wider text-slate-500">
            Operating Date
          </div>
          <div className="font-mono text-sm text-slate-200">{date}</div>
        </div>
        <Badge status={status}>{status}</Badge>
      </div>
    </header>
  );
}
