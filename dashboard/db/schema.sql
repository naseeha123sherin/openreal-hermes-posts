-- OpenReal Marketing Command Center — SQLite schema
-- Time-series + operational tables. Today's creative content is read from
-- the outputs/ folders at request time; these tables hold history & telemetry.

CREATE TABLE IF NOT EXISTS pipeline_runs (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  run_date     TEXT NOT NULL,                 -- ISO date (YYYY-MM-DD)
  status       TEXT NOT NULL,                 -- complete | running | failed | scheduled
  started_at   TEXT,                          -- ISO datetime
  finished_at  TEXT,
  notes        TEXT
);

CREATE TABLE IF NOT EXISTS agent_stages (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  run_date     TEXT NOT NULL,
  agent_name   TEXT NOT NULL,                 -- Research | Writer | Visual Prompt | Creative | Publishing | Performance Review
  order_idx    INTEGER NOT NULL,
  status       TEXT NOT NULL,                 -- complete | running | pending | failed
  duration_ms  INTEGER DEFAULT 0,
  detail       TEXT
);

CREATE TABLE IF NOT EXISTS posts (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  post_date    TEXT NOT NULL,
  post_type    TEXT NOT NULL,                 -- image | video
  topic        TEXT,
  platform     TEXT,                          -- LinkedIn | Instagram
  status       TEXT NOT NULL,                 -- published | scheduled | draft | failed
  headline     TEXT,
  caption      TEXT,
  file_path    TEXT,                          -- relative path under outputs/
  scheduled_at TEXT
);

CREATE TABLE IF NOT EXISTS metrics (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  metric_date     TEXT NOT NULL,
  platform        TEXT NOT NULL,
  post_type       TEXT NOT NULL,
  impressions     INTEGER DEFAULT 0,
  engagements     INTEGER DEFAULT 0,
  clicks          INTEGER DEFAULT 0,
  likes           INTEGER DEFAULT 0,
  comments        INTEGER DEFAULT 0,
  shares          INTEGER DEFAULT 0,
  engagement_rate REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS costs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  cost_date     TEXT NOT NULL,
  agent_name    TEXT NOT NULL,
  model         TEXT,
  input_tokens  INTEGER DEFAULT 0,
  output_tokens INTEGER DEFAULT 0,
  cost_usd      REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS logs (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  ts        TEXT NOT NULL,                    -- ISO datetime
  level     TEXT NOT NULL,                    -- info | warn | error | success
  agent     TEXT,
  message   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS compliance_checks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  check_date  TEXT NOT NULL,
  scope       TEXT NOT NULL,                  -- brand | legal
  rule        TEXT NOT NULL,
  passed      INTEGER NOT NULL,               -- 1 | 0
  severity    TEXT NOT NULL,                  -- info | low | medium | high
  detail      TEXT
);

CREATE INDEX IF NOT EXISTS idx_metrics_date   ON metrics(metric_date);
CREATE INDEX IF NOT EXISTS idx_costs_date     ON costs(cost_date);
CREATE INDEX IF NOT EXISTS idx_logs_ts        ON logs(ts);
CREATE INDEX IF NOT EXISTS idx_stages_run     ON agent_stages(run_date);
