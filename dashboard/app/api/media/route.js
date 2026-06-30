import { createReadStream, statSync, existsSync } from "node:fs";
import { extname, resolve } from "node:path";
import { CONTENT_ROOT } from "@/lib/paths";

export const dynamic = "force-dynamic";

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
};

// Serves media files that live OUTSIDE /public (under the project's outputs/).
// Validates the requested path stays within CONTENT_ROOT to prevent traversal.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const p = searchParams.get("p");
  if (!p) return new Response("Missing path", { status: 400 });

  const abs = resolve(p);
  const root = resolve(CONTENT_ROOT);
  if (!abs.startsWith(root)) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!existsSync(abs)) {
    return new Response("Not found", { status: 404 });
  }

  const stat = statSync(abs);
  const type = MIME[extname(abs).toLowerCase()] || "application/octet-stream";
  const range = request.headers.get("range");

  if (range) {
    const m = range.match(/bytes=(\d+)-(\d*)/);
    const start = m ? parseInt(m[1], 10) : 0;
    const end = m && m[2] ? parseInt(m[2], 10) : stat.size - 1;
    const chunk = end - start + 1;
    const stream = createReadStream(abs, { start, end });
    return new Response(streamToWeb(stream), {
      status: 206,
      headers: {
        "Content-Type": type,
        "Content-Length": String(chunk),
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
      },
    });
  }

  const stream = createReadStream(abs);
  return new Response(streamToWeb(stream), {
    status: 200,
    headers: {
      "Content-Type": type,
      "Content-Length": String(stat.size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    },
  });
}

// Node Readable -> Web ReadableStream
function streamToWeb(nodeStream) {
  return new ReadableStream({
    start(controller) {
      nodeStream.on("data", (chunk) => controller.enqueue(new Uint8Array(chunk)));
      nodeStream.on("end", () => controller.close());
      nodeStream.on("error", (err) => controller.error(err));
    },
    cancel() {
      nodeStream.destroy();
    },
  });
}
