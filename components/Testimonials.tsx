"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/site";

// Entries still holding "[placeholder]" text are left out until the client approves real ones.
const approved = testimonials.filter((t) => !t.quote.startsWith("[") && !t.name.startsWith("["));

/** One large quote at a time; arrows appear only when there is more than one. */
export default function Testimonials({ size = "lg" }: { size?: "lg" | "md" }) {
  const [i, setI] = useState(0);
  if (approved.length === 0) return null;
  const t = approved[i];
  const go = (d: number) => setI((v) => (v + d + approved.length) % approved.length);

  return (
    <figure>
      <blockquote
        key={i}
        className={`animate-rise font-medium leading-[1.15] tracking-[-0.025em] text-navy text-balance ${
          size === "lg" ? "text-3xl sm:text-4xl lg:text-[3.25rem]" : "text-2xl sm:text-3xl"
        }`}
      >
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-10 flex items-center justify-between gap-6 border-t border-navy/15 pt-6">
        <span className="text-sm">
          <span className="block font-semibold text-navy">{t.name}</span>
          <span className="text-muted">{t.role}</span>
        </span>
        {approved.length > 1 && (
          <span className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 text-navy transition hover:bg-navy hover:text-white">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 text-navy transition hover:bg-navy hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </button>
          </span>
        )}
      </figcaption>
    </figure>
  );
}
