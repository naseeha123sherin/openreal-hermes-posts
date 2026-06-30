"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function TooltipBox({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-cyan-400/30 bg-navy-900/95 px-3 py-2 text-[11px] shadow-glass backdrop-blur">
      <div className="mb-1 font-mono text-slate-400">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: p.stroke || p.color }}
          />
          <span className="text-slate-300">{p.name}:</span>
          <span className="font-semibold text-slate-100">
            {Number(p.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MetricsChart({ data }) {
  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="gImpr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38f0ff" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#38f0ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gEng" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,240,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(d) => d.slice(5)}
            tickLine={false}
            axisLine={false}
            minTickGap={20}
          />
          <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v)} />
          <Tooltip content={<TooltipBox />} />
          <Area
            type="monotone"
            dataKey="impressions"
            name="Impressions"
            stroke="#38f0ff"
            strokeWidth={2}
            fill="url(#gImpr)"
          />
          <Area
            type="monotone"
            dataKey="engagements"
            name="Engagements"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#gEng)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
