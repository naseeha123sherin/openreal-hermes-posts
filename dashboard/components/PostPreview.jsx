import { Card, Badge, fmtTime } from "./ui";
import ImageViewer from "./ImageViewer";

export default function PostPreview({ post, title }) {
  const isVideo = post.type === "video";
  return (
    <Card
      title={title}
      subtitle={`${post.platform} · ${isVideo ? "Video" : "Image"} post`}
      action={<Badge status={post.status}>{post.status}</Badge>}
    >
      <div className="overflow-hidden rounded-xl border border-cyan-400/10 bg-navy-950/60">
        <div className="relative aspect-square w-full">
          {post.mediaUrl ? (
            isVideo ? (
              <video
                src={post.mediaUrl}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <ImageViewer src={post.mediaUrl} alt={post.topic} />
            )
          ) : (
            <Placeholder isVideo={isVideo} />
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-[10px] uppercase tracking-wider text-slate-500">
          Topic
        </div>
        <p className="mt-1 text-sm font-medium text-slate-100">{post.topic}</p>
      </div>

      <div className="mt-3">
        <div className="text-[10px] uppercase tracking-wider text-slate-500">
          Caption
        </div>
        <p className="scroll-thin mt-1 max-h-28 overflow-y-auto whitespace-pre-line text-[12px] leading-relaxed text-slate-300">
          {post.caption}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-cyan-400/10 pt-3 text-[11px] text-slate-400">
        <span className="font-mono">
          {post.source === "file" ? post.fileName : "mock asset"}
        </span>
        <span>Scheduled {fmtTime(post.scheduledAt)} UTC</span>
      </div>
    </Card>
  );
}

function Placeholder({ isVideo }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_40%,rgba(56,240,255,0.12),transparent_60%)]">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-navy-800/70 text-2xl text-cyan-200/70">
        {isVideo ? "▶" : "▣"}
      </div>
      <div className="text-[11px] uppercase tracking-wider text-slate-500">
        {isVideo ? "Video preview" : "Image preview"} · awaiting asset
      </div>
    </div>
  );
}
