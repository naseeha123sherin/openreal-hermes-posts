import { query, queryOne } from "./db.js";
import {
  listDir,
  readText,
  parseSections,
  parseFrontMatterField,
  findByDate,
  toMediaUrl,
} from "./files.js";
import { DIRS, TODAY } from "./paths.js";
import {
  LEGAL_RULES,
  BRAND_RULES,
  evaluate,
  summarize,
} from "./compliance.js";

const PIPELINE = [
  "Research",
  "Writer",
  "Visual Prompt",
  "Creative",
  "Publishing",
  "Performance Review",
];

// --- Today's post package (file-driven, with mock fallback) -------------------
function loadTodayPackage() {
  const file = findByDate(DIRS.posts, TODAY, [".md"]) || listDir(DIRS.posts, [".md"])[0];
  const md = file ? readText(file.path) : null;
  if (!md) return { source: "mock", file: null, sections: {}, topic: null, raw: null };
  const sections = parseSections(md);
  const topic =
    parseFrontMatterField(md, "Topic") ||
    sections["topic"]?.split("\n")[0]?.replace(/\*\*/g, "") ||
    "Untitled topic";
  return { source: "file", file: file.name, sections, topic, raw: md };
}

// All visible copy concatenated — used by the compliance scanner.
function copyCorpus(pkg) {
  if (pkg.source !== "file") return MOCK_COPY;
  const keys = [
    "linkedin post",
    "instagram caption",
    "why this matters",
    "topic",
  ];
  const parts = keys.map((k) => pkg.sections[k]).filter(Boolean);
  return parts.length ? parts.join("\n\n") : pkg.raw || MOCK_COPY;
}

const MOCK_COPY = `The operational layer of private asset ownership—cap tables, transfer approvals, record-keeping—still runs on email, spreadsheets, and manual processes.

Private markets need infrastructure that consolidates these workflows into a single source of truth. Verification, approval, and history—all in one place. That's operational discipline. That's how private markets grow responsibly.

#PrivateMarkets #Infrastructure #Operations #Governance`;

// --- Pipeline ------------------------------------------------------------------
export function getPipeline() {
  const run = queryOne(
    `SELECT * FROM pipeline_runs WHERE run_date = ? ORDER BY id DESC LIMIT 1`,
    [TODAY]
  );
  let stages = query(
    `SELECT * FROM agent_stages WHERE run_date = ? ORDER BY order_idx ASC`,
    [TODAY]
  );
  if (!stages || stages.length === 0) {
    // Mock: research/writer/visual done, creative running, rest pending.
    stages = PIPELINE.map((name, i) => ({
      agent_name: name,
      order_idx: i,
      status: i < 3 ? "complete" : i === 3 ? "running" : "pending",
      duration_ms: i < 3 ? 40000 + i * 9000 : 0,
      detail: "Mock stage data.",
    }));
  }
  const status = run?.status || "running";
  return { run: run || { status, run_date: TODAY }, stages, status };
}

// --- Daily status summary ------------------------------------------------------
export function getDailyStatus() {
  const { run, stages } = getPipeline();
  const done = stages.filter((s) => s.status === "complete").length;
  const failed = stages.filter((s) => s.status === "failed").length;
  const errorCount =
    queryOne(`SELECT COUNT(*) c FROM logs WHERE level='error' AND ts LIKE ?`, [
      `${TODAY}%`,
    ])?.c ?? 0;
  return {
    date: TODAY,
    status: run.status || "running",
    stagesComplete: done,
    stagesTotal: stages.length,
    failed,
    errorCount,
    progress: Math.round((done / stages.length) * 100),
  };
}

// --- Today's posts -------------------------------------------------------------
export function getTodayPosts() {
  const pkg = loadTodayPackage();
  const sec = pkg.sections;

  const imageFile = findByDate(DIRS.images, TODAY, [".png", ".jpg", ".jpeg"]) ||
    listDir(DIRS.images, [".png", ".jpg", ".jpeg"])[0];
  const videoFile =
    findByDate(DIRS.videos, TODAY, [".mp4", ".mov", ".webm"]) ||
    listDir(DIRS.videos, [".mp4", ".mov", ".webm"])[0];

  const dbPosts = query(`SELECT * FROM posts WHERE post_date = ?`, [TODAY]) || [];
  const dbImage = dbPosts.find((p) => p.post_type === "image");
  const dbVideo = dbPosts.find((p) => p.post_type === "video");

  const image = {
    type: "image",
    platform: dbImage?.platform || "LinkedIn",
    topic: pkg.topic || dbImage?.topic || "Why Private Asset Administration Needs Modern Infrastructure",
    caption: sec["linkedin post"] || dbImage?.caption || MOCK_COPY,
    status: dbImage?.status || "scheduled",
    scheduledAt: dbImage?.scheduled_at || `${TODAY}T13:00:00Z`,
    mediaUrl: imageFile ? toMediaUrl(imageFile.path) : null,
    fileName: imageFile?.name || null,
    source: imageFile ? "file" : "mock",
  };

  const video = {
    type: "video",
    platform: dbVideo?.platform || "Instagram",
    topic: pkg.topic || dbVideo?.topic || "The Operational Layer Behind Private Markets",
    caption: sec["instagram caption"] || dbVideo?.caption || MOCK_COPY,
    status: dbVideo?.status || "scheduled",
    scheduledAt: dbVideo?.scheduled_at || `${TODAY}T16:00:00Z`,
    mediaUrl: videoFile ? toMediaUrl(videoFile.path) : null,
    fileName: videoFile?.name || null,
    source: videoFile ? "file" : "mock",
  };

  return { image, video, packageSource: pkg.source, packageFile: pkg.file };
}

// --- Calendar ------------------------------------------------------------------
export function getCalendar() {
  // Calendar shows today and upcoming dates only.
  let posts = query(
    `SELECT post_date, post_type, platform, status, topic, scheduled_at
     FROM posts WHERE post_date >= ? ORDER BY post_date ASC, post_type ASC LIMIT 40`,
    [TODAY]
  );
  if (!posts || posts.length === 0) {
    posts = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(Date.parse(TODAY + "T00:00:00Z") + i * 86400000);
      const date = d.toISOString().slice(0, 10);
      posts.push(
        { post_date: date, post_type: "image", platform: "LinkedIn", status: "scheduled", topic: "Private market infrastructure", scheduled_at: `${date}T13:00:00Z` },
        { post_date: date, post_type: "video", platform: "Instagram", status: "scheduled", topic: "Operational discipline", scheduled_at: `${date}T16:00:00Z` }
      );
    }
  }
  // Group by date, chronological from today forward.
  const byDate = {};
  for (const p of posts) {
    (byDate[p.post_date] ||= []).push(p);
  }
  return Object.entries(byDate)
    .map(([date, items]) => ({ date, items }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

// --- Metrics -------------------------------------------------------------------
export function getMetrics() {
  let rows = query(
    `SELECT metric_date, platform, post_type,
            SUM(impressions) impressions, SUM(engagements) engagements,
            SUM(clicks) clicks, AVG(engagement_rate) engagement_rate
     FROM metrics GROUP BY metric_date, platform ORDER BY metric_date ASC`
  );
  if (!rows || rows.length === 0) {
    rows = [];
    for (let i = 13; i >= 1; i--) {
      const d = new Date(Date.parse(TODAY + "T00:00:00Z") - i * 86400000);
      const date = d.toISOString().slice(0, 10);
      const g = 1 + (14 - i) * 0.04;
      rows.push(
        { metric_date: date, platform: "LinkedIn", post_type: "image", impressions: Math.round(4200 * g), engagements: Math.round(280 * g), clicks: Math.round(60 * g), engagement_rate: +(6 + i * 0.05).toFixed(2) },
        { metric_date: date, platform: "Instagram", post_type: "video", impressions: Math.round(6100 * g), engagements: Math.round(420 * g), clicks: Math.round(90 * g), engagement_rate: +(6.5 + i * 0.04).toFixed(2) }
      );
    }
  }
  // Build a per-day series combining platforms for charts.
  const series = {};
  for (const r of rows) {
    const s = (series[r.metric_date] ||= {
      date: r.metric_date,
      impressions: 0,
      engagements: 0,
      clicks: 0,
      LinkedIn: 0,
      Instagram: 0,
    });
    s.impressions += r.impressions;
    s.engagements += r.engagements;
    s.clicks += r.clicks;
    s[r.platform] = r.impressions;
  }
  const chart = Object.values(series).sort((a, b) => (a.date < b.date ? -1 : 1));
  const totalImpr = chart.reduce((a, c) => a + c.impressions, 0);
  const totalEng = chart.reduce((a, c) => a + c.engagements, 0);
  const last = chart[chart.length - 1] || {};
  const prev = chart[chart.length - 2] || {};
  const erNow = last.impressions ? (last.engagements / last.impressions) * 100 : 0;
  const erPrev = prev.impressions ? (prev.engagements / prev.impressions) * 100 : 0;
  return {
    chart,
    totals: {
      impressions: totalImpr,
      engagements: totalEng,
      avgEngagementRate: totalImpr ? +((totalEng / totalImpr) * 100).toFixed(2) : 0,
      erDelta: +(erNow - erPrev).toFixed(2),
    },
  };
}

// --- Costs ---------------------------------------------------------------------
export function getCosts() {
  let rows = query(
    `SELECT cost_date, agent_name, SUM(input_tokens) input_tokens,
            SUM(output_tokens) output_tokens, SUM(cost_usd) cost_usd
     FROM costs GROUP BY cost_date, agent_name ORDER BY cost_date ASC`
  );
  if (!rows || rows.length === 0) {
    rows = [];
    const agents = ["Research", "Writer", "Visual Prompt", "Creative", "Performance Review"];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.parse(TODAY + "T00:00:00Z") - i * 86400000);
      const date = d.toISOString().slice(0, 10);
      for (const a of agents) {
        rows.push({ cost_date: date, agent_name: a, input_tokens: 5000, output_tokens: 2500, cost_usd: a === "Creative" ? 0.06 : 0.052 });
      }
    }
  }
  const byDate = {};
  const byAgent = {};
  for (const r of rows) {
    const d = (byDate[r.cost_date] ||= { date: r.cost_date, cost: 0, tokens: 0 });
    d.cost += r.cost_usd;
    d.tokens += r.input_tokens + r.output_tokens;
    const a = (byAgent[r.agent_name] ||= { agent: r.agent_name, cost: 0, tokens: 0 });
    a.cost += r.cost_usd;
    a.tokens += r.input_tokens + r.output_tokens;
  }
  const chart = Object.values(byDate)
    .map((d) => ({ ...d, cost: +d.cost.toFixed(4) }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  const agents = Object.values(byAgent)
    .map((a) => ({ ...a, cost: +a.cost.toFixed(4) }))
    .sort((a, b) => b.cost - a.cost);
  const totalCost = +chart.reduce((a, c) => a + c.cost, 0).toFixed(2);
  const totalTokens = chart.reduce((a, c) => a + c.tokens, 0);
  const todayCost = +(byDate[TODAY]?.cost || 0).toFixed(2);
  return {
    chart,
    agents,
    totals: {
      totalCost,
      totalTokens,
      todayCost,
      avgPerDay: chart.length ? +(totalCost / chart.length).toFixed(2) : 0,
    },
  };
}

// --- Logs ----------------------------------------------------------------------
export function getLogs(limit = 40) {
  // Prefer real log files if present.
  const files = listDir(DIRS.logs, [".log", ".txt", ".jsonl"]);
  if (files.length) {
    const txt = readText(files[0].path) || "";
    const lines = txt.split("\n").filter(Boolean).slice(-limit).reverse();
    const parsed = lines.map((line, i) => {
      const level = /error|fail/i.test(line)
        ? "error"
        : /warn/i.test(line)
        ? "warn"
        : /success|done|✓/i.test(line)
        ? "success"
        : "info";
      return { id: i, ts: "", level, agent: "log", message: line };
    });
    if (parsed.length) return { source: "file", file: files[0].name, entries: parsed };
  }
  let rows = query(
    `SELECT * FROM logs ORDER BY ts DESC LIMIT ?`,
    [limit]
  );
  if (!rows || rows.length === 0) {
    rows = [
      { id: 1, ts: `${TODAY}T06:05:00Z`, level: "info", agent: "Research", message: "Topic locked: institutional private-asset infrastructure." },
      { id: 2, ts: `${TODAY}T06:09:00Z`, level: "success", agent: "Writer", message: "Brand tone check passed (institutional, non-promotional)." },
      { id: 3, ts: `${TODAY}T06:15:00Z`, level: "warn", agent: "Creative", message: "Image model latency elevated (>20s). Continuing." },
      { id: 4, ts: `${TODAY}T06:22:00Z`, level: "error", agent: "Creative", message: "Video render attempt 1 failed: model timeout. Retrying." },
      { id: 5, ts: `${TODAY}T06:24:00Z`, level: "success", agent: "Creative", message: "Video asset rendered on retry (attempt 2)." },
    ];
  }
  return { source: "db", file: null, entries: rows };
}

// --- Compliance ----------------------------------------------------------------
export function getCompliance() {
  const pkg = loadTodayPackage();
  const corpus = copyCorpus(pkg);
  const legal = evaluate(LEGAL_RULES, corpus);
  const brand = evaluate(BRAND_RULES, corpus);
  return {
    legal: { results: legal, summary: summarize(legal) },
    brand: { results: brand, summary: summarize(brand) },
    scanned: pkg.source === "file" ? pkg.file : "mock copy corpus",
  };
}
