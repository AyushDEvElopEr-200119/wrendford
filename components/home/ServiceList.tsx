"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import type { Photo } from "@/lib/images";

export type ServiceRow = { id: string; title: string; items: string[]; photo: Photo };

/**
 * Numbered service rows. On devices with a mouse, a photo of the hovered service
 * follows the cursor.
 */
export default function ServiceList({ rows }: { rows: ServiceRow[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = card.current;
    const area = wrap.current;
    if (!el || !area || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const onMove = (e: MouseEvent) => {
      const r = area.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    area.addEventListener("mousemove", onMove);
    return () => area.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    if (!card.current) return;
    gsap.to(card.current, {
      scale: active === null ? 0.6 : 1,
      autoAlpha: active === null ? 0 : 1,
      rotate: active === null ? -6 : 0,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [active]);

  return (
    <div ref={wrap} className="relative" onMouseLeave={() => setActive(null)}>
      <ul data-stagger className="border-t border-navy/15">
        {rows.map((row, i) => (
          <li key={row.id} onMouseEnter={() => setActive(i)}>
            <Link
              href={`/services/${row.id}`}
              className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-5 border-b border-navy/15 py-8 sm:gap-x-10 lg:grid-cols-[6rem_1.2fr_1fr_auto] lg:items-center lg:py-10"
            >
              <span className="col-start-1 row-start-1 pt-2 font-mono text-xs text-faint lg:pt-0">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="col-start-2 row-start-1 text-2xl font-semibold tracking-[-0.03em] text-navy transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl lg:text-[2.75rem]">
                {row.title}
              </h3>
              <p className="col-start-2 row-start-2 mt-3 text-sm leading-relaxed text-muted lg:col-start-3 lg:row-start-1 lg:mt-0">{row.items.join(" · ")}</p>
              <span className="col-start-3 row-start-1 grid h-12 w-12 place-items-center rounded-full border border-navy/20 text-navy transition-all duration-500 group-hover:rotate-45 group-hover:border-navy group-hover:bg-navy group-hover:text-white lg:col-start-4">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={card}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-0 z-20 hidden h-60 w-80 overflow-hidden rounded-xl opacity-0 shadow-2xl lg:block"
        style={{ marginLeft: -160, marginTop: -120 }}
      >
        {rows.map((row, i) => (
          <Image
            key={row.id}
            src={row.photo.src}
            alt=""
            fill
            sizes="320px"
            className={`object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
