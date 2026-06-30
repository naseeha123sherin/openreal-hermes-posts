import { join, dirname } from "node:path";

// The automation writes into the project root's outputs/ and logs/ folders.
// The dashboard lives in <root>/dashboard, so by default we look one level up.
// Override with CONTENT_ROOT in .env.local if your layout differs.
export const CONTENT_ROOT =
  process.env.CONTENT_ROOT || dirname(process.cwd());

export const DIRS = {
  posts: join(CONTENT_ROOT, "outputs", "posts"),
  videos: join(CONTENT_ROOT, "outputs", "videos"),
  images: join(CONTENT_ROOT, "outputs", "images"),
  prompts: join(CONTENT_ROOT, "outputs", "prompts"),
  review: join(CONTENT_ROOT, "outputs", "review"),
  logs: join(CONTENT_ROOT, "logs"),
};

// "Today" tracks the real current date (UTC) so newly created daily content
// appears automatically. Pin it to a specific day with DASHBOARD_TODAY if needed.
export const TODAY =
  process.env.DASHBOARD_TODAY || new Date().toISOString().slice(0, 10);
