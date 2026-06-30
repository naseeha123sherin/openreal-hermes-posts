import { Card, StatusDot } from "./ui";
import { TODAY } from "@/lib/paths";

export default function ContentCalendar({ days }) {
  return (
    <Card
      title="Content Calendar"
      subtitle="Scheduled & published posts"
      className="h-full"
    >
      <div className="scroll-thin max-h-[420px] space-y-2 overflow-y-auto pr-1">
        {days.map((d) => {
          const isToday = d.date === TODAY;
          return (
            <div
              key={d.date}
              className={`rounded-lg border p-3 ${
                isToday
                  ? "border-cyan-400/40 bg-cyan-400/5 shadow-glow-cyan"
                  : "border-cyan-400/10 bg-navy-850/40"
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-200">{d.date}</span>
                {isToday && (
                  <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyan-200">
                    Today
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {d.items.map((it, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 text-[11px]"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <StatusDot status={it.status} />
                      <span className="text-slate-400">
                        {it.post_type === "video" ? "▶" : "▣"}
                      </span>
                      <span className="truncate text-slate-300">{it.topic}</span>
                    </div>
                    <span className="shrink-0 text-slate-500">{it.platform}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
