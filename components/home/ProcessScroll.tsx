"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = { step: string; title: string; text: string; detail: string };

/**
 * How we work. On desktop the section pins and the steps slide sideways as you scroll;
 * on small screens (or with reduced motion) they simply stack.
 */
export default function ProcessScroll({ steps, intro }: { steps: Step[]; intro: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.to(t, { x: () => -distance(), ease: "none" }, 0);
      tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, []);

  // GSAP wraps a pinned element in its own "pin-spacer" div. The outer <div> keeps that
  // spacer inside a node React owns, so React can remove the section when the page changes.
  return (
    <div>
    <section ref={section} className="grain overflow-hidden bg-navy text-white">
      <div className="flex min-h-screen flex-col justify-center py-20 lg:py-0">
        <div ref={track} className="flex flex-col gap-12 px-5 lg:w-max lg:flex-row lg:items-stretch lg:gap-0 lg:px-0">
          <div className="lg:flex lg:w-[42vw] lg:shrink-0 lg:flex-col lg:justify-center lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
            {intro}
          </div>
          {steps.map((s) => (
            <article
              key={s.step}
              className="relative border-t border-white/15 pt-8 lg:flex lg:w-[30vw] lg:min-w-[22rem] lg:shrink-0 lg:flex-col lg:justify-between lg:border-l lg:border-t-0 lg:px-12 lg:py-4"
            >
              <span className="block text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-white/15 lg:text-[9rem]">{s.step}</span>
              <div className="mt-6 lg:mt-24">
                <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{s.text}</p>
                <p className="mt-6 max-w-sm border-t border-white/10 pt-4 text-xs leading-relaxed text-white/45">{s.detail}</p>
              </div>
            </article>
          ))}
          <div className="hidden lg:block lg:w-[8vw] lg:shrink-0" />
        </div>
        <div className="mx-auto mt-14 hidden h-px w-full max-w-7xl bg-white/10 px-8 lg:block">
          <div ref={bar} className="h-px origin-left bg-white" />
        </div>
      </div>
    </section>
    </div>
  );
}
