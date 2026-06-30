import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { DIRS } from "./paths.js";

// --- low-level safe helpers ----------------------------------------------------
export function listDir(dir, exts = null) {
  if (!existsSync(dir)) return [];
  try {
    return readdirSync(dir)
      .filter((f) => !f.startsWith("."))
      .filter((f) => (exts ? exts.includes(extname(f).toLowerCase()) : true))
      .map((f) => {
        const full = join(dir, f);
        let mtime = 0;
        try {
          mtime = statSync(full).mtimeMs;
        } catch {}
        return { name: f, path: full, mtime };
      })
      .sort((a, b) => b.mtime - a.mtime);
  } catch {
    return [];
  }
}

export function readText(path) {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return null;
  }
}

// --- markdown section parser ---------------------------------------------------
// Splits a post package on "## N. Title" / "## Title" headings into a map.
export function parseSections(md) {
  if (!md) return {};
  const sections = {};
  const lines = md.split("\n");
  let current = "_intro";
  let buf = [];
  const flush = () => {
    if (buf.length) sections[current] = buf.join("\n").trim();
    buf = [];
  };
  for (const line of lines) {
    const m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s*$/);
    if (m) {
      flush();
      current = m[1].trim().toLowerCase();
    } else {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

export function parseFrontMatterField(md, label) {
  if (!md) return null;
  const re = new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`, "i");
  const m = md.match(re);
  return m ? m[1].trim() : null;
}

// Find a file in a dir whose name contains the given date, optionally by ext.
export function findByDate(dir, date, exts = null) {
  const files = listDir(dir, exts);
  return files.find((f) => f.name.includes(date)) || null;
}

// Convert an absolute path under CONTENT_ROOT to a media API URL.
export function toMediaUrl(absPath) {
  if (!absPath) return null;
  // Encode the absolute path; the /api/media route validates it stays under root.
  return `/api/media?p=${encodeURIComponent(absPath)}`;
}

export const dirs = DIRS;
export { basename };
