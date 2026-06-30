import Header from "@/components/Header";
import DailyStatus from "@/components/DailyStatus";
import AgentPipeline from "@/components/AgentPipeline";
import PostPreview from "@/components/PostPreview";
import ContentCalendar from "@/components/ContentCalendar";
import CompliancePanel from "@/components/CompliancePanel";
import LogsPanel from "@/components/LogsPanel";

import {
  getDailyStatus,
  getPipeline,
  getTodayPosts,
  getCalendar,
  getCompliance,
  getLogs,
} from "@/lib/data";

// Read fresh files + DB on every request.
export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const status = getDailyStatus();
  const { stages } = getPipeline();
  const { image, video } = getTodayPosts();
  const calendar = getCalendar();
  const compliance = getCompliance();
  const logs = getLogs();

  return (
    <main className="mx-auto max-w-[1400px] px-5 py-6 lg:px-8">
      <Header date={status.date} status={status.status} />

      {/* 1 — Daily automation status */}
      <DailyStatus status={status} />

      {/* 2 — Agent pipeline */}
      <div className="mt-5">
        <AgentPipeline stages={stages} />
      </div>

      {/* 3 + 4 — Today's image & video previews + calendar */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <PostPreview post={image} title="Today's Image Post" />
        <PostPreview post={video} title="Today's Video Post" />
        {/* 5 — Content calendar */}
        <ContentCalendar days={calendar} />
      </div>

      {/* 6 + 7 — Brand & legal compliance */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <CompliancePanel
          title="Brand Compliance"
          subtitle={`Tone & visual identity · scanned: ${compliance.scanned}`}
          data={compliance.brand}
        />
        <CompliancePanel
          title="OpenReal Legal / Compliance Check"
          subtitle="Regulated-market language controls"
          data={compliance.legal}
        />
      </div>

      {/* Logs & errors */}
      <div className="mt-5">
        <LogsPanel logs={logs} />
      </div>

      <footer className="mt-8 pb-4 text-center text-[11px] text-slate-600">
        OpenReal Marketing Command Center · Hermes / Paperclip · local instance
      </footer>
    </main>
  );
}
