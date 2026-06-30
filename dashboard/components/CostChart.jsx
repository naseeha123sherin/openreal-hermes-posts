"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

function TooltipBox({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-cyan-400/30 bg-navy-900/95 px-3 py-2 text-[11px] shadow-glass backdrop-blur">
      <div className="mb-1 font-mono text-slate-400">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="text-slate-100">
          {unit === "usd"
            ? `$${Number(p.value).toFixed(2)}`
            : Number(p.value).toLocaleString() + " tokens"}
        </div>
      ))}
    </div>
  );
}

const PALETTE = ["#38f0ff", "#22d3ee", "#3b82f6", "#0891b2", "#60a5fa", "#1d4ed8"];

export function CostTrend({ data }) {
  return (
    <div className="h-[180px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,240,255,0.06)" vertical={false} />
          <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} tickLine={false} axisLine={false} minTickGap={20} />
          <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v) => `$${v}`} />
          <Tooltip cursor={{ fill: "rgba(56,240,255,0.05)" }} content={<TooltipBox unit="usd" />} />
          <Bar dataKey="cost" radius={[3, 3, 0, 0]} fill="#22d3ee" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CostByAgent({ data }) {
  return (
    <div className="h-[180px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart layout="vertical" data={data} margin={{ top: 4, right: 12, left: 8, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="agent"
            width={104}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
          />
          <Tooltip cursor={{ fill: "rgba(56,240,255,0.05)" }} content={<TooltipBox unit="usd" />} />
          <Bar dataKey="cost" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
