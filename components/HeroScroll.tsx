"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import VideoSurface from "./HeroVideo";

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // easeInOutCubic

/* When pinned, the hero slides up under the 80px sticky header (-mt-20) and pads its content back down (pt-20). */
/** How tall the pinned hero is (in viewport heights) — more = slower expansion. */
const SCROLL_LENGTH_VH = 250;
/** Share of that scroll used for growing; the rest holds the video at full screen. */
const GROW_PORTION = 0.7;

type Start = { x: number; y: number; w: number; h: number; W: number; H: number };

/**
 * Home hero. On desktop the section is pinned while you scroll: the video grows from its
 * glass frame to cover the whole screen and the text fades away. Scrolling back up reverses it.
 * On small/short screens or with reduced motion it is a normal, static hero.
 */
export default function HeroScroll({
  left,
  aside,
  behind,
  cue,
}: {
  left: React.ReactNode;
  /** decorations painted behind the video frame; fade out as it grows */
  behind?: React.ReactNode;
  /** decorations around the video frame (floating cards); fade out as it grows */
  aside?: React.ReactNode;
  /** scroll hint; fades out as it grows */
  cue?: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [start, setStart] = useState<Start | null>(null);
  const [p, setP] = useState(0);

  // Only pin on screens big enough to show the whole hero, and never with reduced motion.
  useEffect(() => {
    const big = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(big.matches && !calm.matches);
    update();
    big.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      big.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  const measure = useCallback(() => {
    const s = slotRef.current?.getBoundingClientRect();
    const c = stickyRef.current?.getBoundingClientRect();
    if (!s || !c) return;
    setStart({ x: s.left - c.left, y: s.top - c.top, w: s.width, h: s.height, W: c.width, H: c.height });
  }, []);

  useEffect(() => {
    if (!enabled) {
      setP(0);
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const raw = total > 0 ? -el.getBoundingClientRect().top / total : 0;
        setP(clamp(raw / GROW_PORTION));
      });
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    onScroll();
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled, measure]);

  const e = ease(p);
  const fade: React.CSSProperties = {
    opacity: 1 - clamp(p / 0.45),
    transform: `translateY(${-p * 60}px)`,
    pointerEvents: p > 0.3 ? "none" : undefined,
  };
  const caption = clamp((p - 0.82) / 0.18);

  return (
    <section ref={sectionRef} className={enabled ? "relative -mt-20" : "relative"} style={enabled ? { height: `${SCROLL_LENGTH_VH}vh` } : undefined}>
      <div ref={stickyRef} className={enabled ? "pointer-events-none sticky top-0 z-[55] h-screen overflow-hidden" : "relative pb-4"}>
        <div
          className={`mx-auto grid max-w-7xl items-center gap-6 px-5 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 ${
            enabled ? "h-full pt-20" : "pt-8 lg:pt-10"
          }`}
        >
          <div className="pointer-events-auto relative z-10" style={enabled ? fade : undefined}>
            <div className="animate-rise">{left}</div>
          </div>

          <div className="pointer-events-auto relative lg:pl-4">
            {behind && (
              <div className="pointer-events-none absolute inset-0" style={enabled ? fade : undefined}>
                {behind}
              </div>
            )}
            {aside && (
              <div className="pointer-events-none absolute inset-0 z-10" style={enabled ? fade : undefined}>
                {aside}
              </div>
            )}
            <div ref={slotRef} className="relative ml-auto w-full max-w-[26rem] xl:max-w-md">
              {/* sizer: reserves the frame's space */}
              <div className="invisible" aria-hidden="true">
                <div className="aspect-[4/5]" />
              </div>
              {!enabled && <VideoSurface className="absolute inset-0" />}
            </div>
          </div>
        </div>

        {enabled && start && (
          <VideoSurface
            className="pointer-events-auto absolute"
            style={{
              left: lerp(start.x, 0, e),
              top: lerp(start.y, 0, e),
              width: lerp(start.w, start.W, e),
              height: lerp(start.h, start.H, e),
            }}
            radius={lerp(20, 0, e)}
            pad={0}
            caption={caption}
          />
        )}

        {cue && <div style={enabled ? { opacity: 1 - clamp(p / 0.2) } : undefined}>{cue}</div>}
      </div>
    </section>
  );
}
