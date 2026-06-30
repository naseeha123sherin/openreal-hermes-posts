// Seed script — idempotent. Creates data/dashboard.db, applies schema, and
// fills the time-series / operational tables with realistic institutional data.
// Run automatically via `predev`, or manually with `npm run seed`.

import Database from "better-sqlite3";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dataDir = join(root, "data");
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });

const dbPath = join(dataDir, "dashboard.db");
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

const schema = readFileSync(join(__dirname, "schema.sql"), "utf8");
db.exec(schema);

// --- Reset (idempotent reseed) -------------------------------------------------
const tables = [
  "pipeline_runs",
  "agent_stages",
  "posts",
  "metrics",
  "costs",
  "logs",
  "compliance_checks",
];
for (const t of tables) db.exec(`DELETE FROM ${t};`);
db.exec(`DELETE FROM sqlite_sequence;`);

// --- Helpers -------------------------------------------------------------------
const iso = (d) => d.toISOString().slice(0, 10);
const dt = (d) => d.toISOString();
const dayMs = 86400000;
// Deterministic pseudo-random so seeds are stable across runs.
let seed = 1337;
const rand = () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
};
const between = (min, max) => Math.floor(min + rand() * (max - min));

// Base "today" on the real current date (UTC) so the dashboard's live date and
// the seeded history/look-ahead always line up. Override with DASHBOARD_TODAY.
const todayStr = process.env.DASHBOARD_TODAY || new Date().toISOString().slice(0, 10);
const today = new Date(`${todayStr}T08:00:00Z`);
const DAYS = 14;

const AGENTS = [
  { name: "Research", model: "claude-opus-4-8" },
  { name: "Writer", model: "claude-opus-4-8" },
  { name: "Visual Prompt", model: "claude-sonnet-4-6" },
  { name: "Creative", model: "higgsfield-image-v2" },
  { name: "Publishing", model: "n/a" },
  { name: "Performance Review", model: "claude-sonnet-4-6" },
];

const TOPICS = [
  "Why Private Asset Administration Needs Modern Infrastructure",
  "The Operational Layer Behind Private Markets",
  "Cap Table Integrity as a Trust Primitive",
  "Auditability: The Quiet Foundation of Investor Confidence",
  "Structured Workflows for Private Asset Transfers",
  "Record-Keeping Discipline in Modern Private Markets",
  "From Spreadsheets to Single Source of Truth",
];

// --- Pipeline runs + agent stages ---------------------------------------------
const insRun = db.prepare(
  `INSERT INTO pipeline_runs (run_date, status, started_at, finished_at, notes) VALUES (?,?,?,?,?)`
);
const insStage = db.prepare(
  `INSERT INTO agent_stages (run_date, agent_name, order_idx, status, duration_ms, detail) VALUES (?,?,?,?,?,?)`
);

for (let i = DAYS - 1; i >= 0; i--) {
  const d = new Date(today.getTime() - i * dayMs);
  const date = iso(d);
  const isToday = i === 0;
  const start = new Date(d.getTime());
  start.setUTCHours(6, 0, 0, 0);

  // Today's run is mid-pipeline; one historical day failed for realism.
  const failedDay = i === 4;
  let status = "complete";
  if (isToday) status = "running";
  else if (failedDay) status = "failed";

  const finished = new Date(start.getTime() + between(7, 14) * 60000);
  insRun.run(
    date,
    status,
    dt(start),
    isToday ? null : dt(finished),
    isToday
      ? "Pipeline in progress — Creative stage rendering."
      : failedDay
      ? "Creative stage failed: upstream image model timeout. Recovered next cycle."
      : "Image + video posts generated, reviewed, and scheduled."
  );

  AGENTS.forEach((a, idx) => {
    let st = "complete";
    if (isToday) {
      if (idx < 3) st = "complete";
      else if (idx === 3) st = "running";
      else st = "pending";
    } else if (failedDay && a.name === "Creative") {
      st = "failed";
    } else if (failedDay && idx > 3) {
      st = "pending";
    }
    insStage.run(
      date,
      a.name,
      idx,
      st,
      st === "complete" ? between(18000, 95000) : st === "running" ? between(4000, 30000) : 0,
      stageDetail(a.name, st)
    );
  });
}

function stageDetail(name, status) {
  if (status === "failed") return "Render timeout — retried, escalated to logs.";
  if (status === "pending") return "Awaiting upstream stage.";
  if (status === "running") return "Generating creative assets…";
  switch (name) {
    case "Research":
      return "Sourced topic, validated against institutional positioning.";
    case "Writer":
      return "Drafted LinkedIn + Instagram copy, tone-checked.";
    case "Visual Prompt":
      return "Produced image + video prompts with brand constraints.";
    case "Creative":
      return "Rendered 1 image + 1 video asset.";
    case "Publishing":
      return "Scheduled to LinkedIn + Instagram queues.";
    case "Performance Review":
      return "Captured prior-day metrics, updated benchmarks.";
    default:
      return "Done.";
  }
}

// --- Posts ---------------------------------------------------------------------
const insPost = db.prepare(
  `INSERT INTO posts (post_date, post_type, topic, platform, status, headline, caption, file_path, scheduled_at) VALUES (?,?,?,?,?,?,?,?,?)`
);
for (let i = DAYS - 1; i >= 0; i--) {
  const d = new Date(today.getTime() - i * dayMs);
  const date = iso(d);
  const topic = TOPICS[i % TOPICS.length];
  const isToday = i === 0;
  const isFuture = false;
  const status = isToday ? "scheduled" : "published";
  const sched = new Date(d.getTime());
  sched.setUTCHours(13, 0, 0, 0);

  insPost.run(
    date,
    "image",
    topic,
    "LinkedIn",
    status,
    topic,
    "The operational layer of private markets deserves modern infrastructure. #PrivateMarkets #Infrastructure",
    `outputs/images/${date}-openreal-premium-final.png`,
    dt(sched)
  );
  insPost.run(
    date,
    "video",
    topic,
    "Instagram",
    status,
    topic,
    "Verification, approval, and history — in one place. Operational discipline for private markets.",
    `outputs/videos/openreal-video-${date}.mp4`,
    dt(new Date(sched.getTime() + 3 * 3600000))
  );
}

// Upcoming scheduled posts (calendar look-ahead from today forward).
for (let i = 1; i <= 13; i++) {
  const d = new Date(today.getTime() + i * dayMs);
  const date = iso(d);
  const topic = TOPICS[(DAYS + i) % TOPICS.length];
  const sched = new Date(d.getTime());
  sched.setUTCHours(13, 0, 0, 0);
  insPost.run(date, "image", topic, "LinkedIn", "scheduled", topic, "Queued for publication.", "", dt(sched));
  insPost.run(date, "video", topic, "Instagram", "scheduled", topic, "Queued for publication.", "", dt(new Date(sched.getTime() + 3 * 3600000)));
}

// --- Metrics -------------------------------------------------------------------
const insMetric = db.prepare(
  `INSERT INTO metrics (metric_date, platform, post_type, impressions, engagements, clicks, likes, comments, shares, engagement_rate) VALUES (?,?,?,?,?,?,?,?,?,?)`
);
for (let i = DAYS - 1; i >= 1; i--) {
  const d = new Date(today.getTime() - i * dayMs);
  const date = iso(d);
  const growth = 1 + (DAYS - i) * 0.04; // upward institutional trend
  for (const [platform, type, base] of [
    ["LinkedIn", "image", 4200],
    ["Instagram", "video", 6100],
  ]) {
    const impressions = Math.floor(base * growth + between(-300, 600));
    const likes = Math.floor(impressions * (0.03 + rand() * 0.02));
    const comments = Math.floor(impressions * (0.004 + rand() * 0.004));
    const shares = Math.floor(impressions * (0.006 + rand() * 0.005));
    const clicks = Math.floor(impressions * (0.012 + rand() * 0.01));
    const engagements = likes + comments + shares + clicks;
    const er = +((engagements / impressions) * 100).toFixed(2);
    insMetric.run(date, platform, type, impressions, engagements, clicks, likes, comments, shares, er);
  }
}

// --- Costs ---------------------------------------------------------------------
const insCost = db.prepare(
  `INSERT INTO costs (cost_date, agent_name, model, input_tokens, output_tokens, cost_usd) VALUES (?,?,?,?,?,?)`
);
for (let i = DAYS - 1; i >= 0; i--) {
  const d = new Date(today.getTime() - i * dayMs);
  const date = iso(d);
  for (const a of AGENTS) {
    if (a.name === "Publishing") continue; // no model cost
    const isImageModel = a.name === "Creative";
    const inTok = isImageModel ? between(400, 900) : between(3000, 9000);
    const outTok = isImageModel ? 0 : between(1200, 4200);
    // rough blended pricing
    const cost = isImageModel
      ? +(between(4, 9) / 100).toFixed(4) // image render ~ $0.04-0.09
      : +(((inTok * 3) / 1e6) + ((outTok * 15) / 1e6)).toFixed(4);
    insCost.run(date, a.name, a.model, inTok, outTok, cost);
  }
}

// --- Logs ----------------------------------------------------------------------
const insLog = db.prepare(`INSERT INTO logs (ts, level, agent, message) VALUES (?,?,?,?)`);
const logSeed = [
  ["info", "Research", "Topic locked: institutional private-asset infrastructure."],
  ["info", "Writer", "Copy drafted for LinkedIn + Instagram. Tone: controlled."],
  ["success", "Writer", "Brand tone check passed (institutional, non-promotional)."],
  ["info", "Visual Prompt", "Image + video prompts generated with brand color constraints."],
  ["warn", "Creative", "Image model latency elevated (>20s). Continuing."],
  ["info", "Creative", "Image asset rendered: 1536x1536, brand-compliant."],
  ["error", "Creative", "Video render attempt 1 failed: model timeout. Retrying."],
  ["success", "Creative", "Video asset rendered on retry (attempt 2)."],
  ["info", "Publishing", "Image post scheduled to LinkedIn 13:00 UTC."],
  ["info", "Publishing", "Video post scheduled to Instagram 16:00 UTC."],
  ["success", "Performance Review", "Prior-day metrics ingested; ER trending +0.4pp."],
  ["info", "Performance Review", "No anomalies detected in engagement profile."],
];
for (let i = DAYS - 1; i >= 0; i--) {
  const d = new Date(today.getTime() - i * dayMs);
  const base = new Date(d.getTime());
  base.setUTCHours(6, 5, 0, 0);
  logSeed.forEach((l, idx) => {
    // On the failed historical day, keep the error; elsewhere suppress some noise.
    if (i !== 4 && l[0] === "error") return;
    const ts = new Date(base.getTime() + idx * between(20000, 90000));
    insLog.run(dt(ts), l[0], l[1], l[2]);
  });
}

// --- Compliance checks (today) -------------------------------------------------
const insCheck = db.prepare(
  `INSERT INTO compliance_checks (check_date, scope, rule, passed, severity, detail) VALUES (?,?,?,?,?,?)`
);
const tDate = iso(today);
const brandChecks = [
  ["Institutional, controlled tone", 1, "info", "Copy reviewed: measured, non-hyperbolic language."],
  ["No emoji / casual phrasing in LinkedIn copy", 1, "low", "Clean professional register maintained."],
  ["Approved brand palette (navy / cyan)", 1, "info", "Creative assets use brand colors."],
  ["Logo placement & clear-space rules", 1, "low", "Logo lockup within safe area."],
  ["Consistent OpenReal voice across platforms", 1, "info", "LinkedIn + Instagram copy aligned."],
];
const legalChecks = [
  ["No guaranteed returns", 1, "high", "No language implying or promising returns."],
  ["No broker / exchange / marketplace wording", 1, "high", "Positioned as infrastructure, not a trading venue."],
  ["No unrealistic investment claims", 1, "high", "Claims are operational, not performance-based."],
  ["No public sensitive asset details", 1, "high", "No named assets, valuations, or holder data exposed."],
  ["No misleading tokenization language", 1, "medium", "Tokenization not implied; framed as record infrastructure."],
  ["Institutional & controlled brand tone", 1, "medium", "Tone consistent with regulated-market positioning."],
];
for (const [rule, passed, sev, detail] of brandChecks)
  insCheck.run(tDate, "brand", rule, passed, sev, detail);
for (const [rule, passed, sev, detail] of legalChecks)
  insCheck.run(tDate, "legal", rule, passed, sev, detail);

const counts = Object.fromEntries(
  tables.map((t) => [t, db.prepare(`SELECT COUNT(*) c FROM ${t}`).get().c])
);
console.log(`✓ Seeded ${dbPath}`);
console.log("  " + tables.map((t) => `${t}=${counts[t]}`).join("  "));
db.close();
