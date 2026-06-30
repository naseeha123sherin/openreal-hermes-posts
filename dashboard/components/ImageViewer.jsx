"use client";

import { useState, useEffect } from "react";

// Image preview with a fullscreen lightbox. Click the image or the expand
// button to open; click the backdrop, press the close button, or hit Esc to exit.
export default function ImageViewer({ src, alt }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    // Lock body scroll while the lightbox is open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div className="group relative h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onClick={() => setOpen(true)}
          className="h-full w-full cursor-zoom-in object-cover"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="View fullscreen"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-navy-950/70 text-cyan-200 opacity-0 backdrop-blur transition hover:border-cyan-400/60 hover:text-cyan-glow group-hover:opacity-100"
        >
          <ExpandIcon />
        </button>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-6 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close fullscreen"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-navy-900/80 text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-glow"
          >
            <CloseIcon />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-xl border border-cyan-400/20 object-contain shadow-glass"
          />
        </div>
      )}
    </>
  );
}

function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
