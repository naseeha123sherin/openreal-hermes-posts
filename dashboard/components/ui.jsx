// Shared presentational primitives — server-safe (no client hooks).

export function Card({ title, subtitle, action, children, className = "", padded = true }) {
  return (
    <section className={`glass ${className}`}>
      {(title || action) && (
        <header className="flex items-start justify-between gap-3 px-5 pt-4 pb-3">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {subtitle && (
              <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>
            )}
          </div>
          {action}
        </header>
      )}
      {(title || action) && <div className="divider mx-5" />}
      <div className={padded ? "p-5" : ""}>{children}</div>
    </section>
  );
}

const DOT = {
  complete: "dot-green",
  published: "dot-green",
  success: "dot-green",
  pass: "dot-green",
  running: "dot-cyan",
  scheduled: "dot-cyan",
  warn: "dot-amber",
  pending: "dot-grey",
  draft: "dot-grey",
  failed: "dot-red",
  fail: "dot-red",
  error: "dot-red",
};

export function StatusDot({ status, pulse = false }) {
  const cls = DOT[status] || "dot-grey";
  return (
    <span
      className={`dot ${cls} ${pulse && (status === "running") ? "animate-pulseGlow" : ""}`}
    />
  );
}

const BADGE = {
  complete: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  published: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  pass: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  running: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  scheduled: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  warn: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  pending: "text-slate-400 border-slate-500/30 bg-slate-500/10",
  draft: "text-slate-400 border-slate-500/30 bg-slate-500/10",
  failed: "text-rose-300 border-rose-400/30 bg-rose-400/10",
  fail: "text-rose-300 border-rose-400/30 bg-rose-400/10",
  error: "text-rose-300 border-rose-400/30 bg-rose-400/10",
};

export function Badge({ status, children }) {
  const cls = BADGE[status] || BADGE.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}
    >
      <StatusDot status={status} />
      {children || status}
    </span>
  );
}

export function Stat({ label, value, delta, suffix }) {
  const positive = typeof delta === "number" && delta >= 0;
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="stat-value text-2xl font-semibold text-slate-50">
          {value}
          {suffix && <span className="text-sm text-slate-400 ml-0.5">{suffix}</span>}
        </span>
        {typeof delta === "number" && (
          <span
            className={`text-xs font-medium ${
              positive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {positive ? "▲" : "▼"} {Math.abs(delta)}
          </span>
        )}
      </div>
    </div>
  );
}

export function ProgressBar({ value }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-700/60">
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-deep via-cyan-bright to-cyan-glow shadow-glow-cyan transition-all"
        style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function fmtNum(n) {
  if (n == null) return "—";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

export function fmtTime(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    });
  } catch {
    return iso;
  }
}
