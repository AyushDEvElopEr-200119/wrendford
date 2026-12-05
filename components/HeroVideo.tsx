"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { heroVideo } from "@/lib/media";

/**
 * The hero video itself: looping, muted, with a pause button.
 * Its size and position are controlled by the parent (see HeroScroll).
 * - 720p on small screens, 1080p on larger ones
 * - no autoplay when the visitor prefers reduced motion
 */
export default function VideoSurface({
  className = "",
  style,
  radius = 20,
  pad = 0,
  caption = 0,
}: {
  className?: string;
  style?: React.CSSProperties;
  /** outer corner radius in px (inner radius follows) */
  radius?: number;
  /** glass frame padding in px */
  pad?: number;
  /** 0–1 opacity of the full-screen caption */
  caption?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setSrc(window.matchMedia("(min-width: 768px)").matches ? heroVideo.hd : heroVideo.sd);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => setPlaying(false));
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const framed = 1 - caption;

  return (
    <div
      className={`overflow-hidden ${pad > 0.5 ? "glass" : ""} ${className}`}
      style={{ ...style, padding: pad, borderRadius: radius }}
    >
      <div className="relative h-full w-full overflow-hidden bg-navy" style={{ borderRadius: Math.max(0, radius - pad) }}>
        <video
          ref={ref}
          src={src ?? undefined}
          poster={heroVideo.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={heroVideo.label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* light wash while framed; dark scrim + caption when full screen */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/20 via-transparent to-transparent"
          style={{ opacity: framed }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent"
          style={{ opacity: caption }}
        />
        {caption > 0.01 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ opacity: caption }}>
            <div className="mx-auto max-w-7xl px-5 pb-14 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-200">Wrendford Technologies</p>
              <p
                className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl"
                style={{ transform: `translateY(${(1 - caption) * 24}px)` }}
              >
                Software, marketing and SEO — under one roof.
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-white"
        >
          {playing ? <Pause className="h-4 w-4 fill-navy" /> : <Play className="h-4 w-4 fill-navy" />}
        </button>
      </div>
    </div>
  );
}
