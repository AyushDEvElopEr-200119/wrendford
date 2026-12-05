import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { faqs, site } from "@/lib/site";
import Photo from "./Photo";
import type { Photo as PhotoT } from "@/lib/images";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

/** Small label above a heading: a short rule and plain uppercase text. */
export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${
        light ? "text-white/60" : "text-muted"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-navy/40"}`} />
      {children}
    </span>
  );
}

/** Highlighted words inside a heading */
export function Hl({ children }: { children: React.ReactNode }) {
  return <span className="text-accent-500">{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 data-split className="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-navy text-balance sm:text-[2.75rem]">
        {title}
      </h2>
      {text && (
        <p data-reveal className="mt-4 text-[15px] leading-relaxed text-muted">
          {text}
        </p>
      )}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "text" | "light";
  size?: "sm" | "md";
}) {
  if (variant === "text") {
    return (
      <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-[6px] transition hover:decoration-navy">
        {children}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    );
  }
  const pad = size === "sm" ? "px-5 py-2.5 text-xs" : "px-6 py-3.5 text-sm";
  const styles = {
    primary: "bg-navy text-white hover:bg-accent-500",
    outline: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
    light: "bg-white text-navy hover:bg-accent-500 hover:text-white",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-300 ${pad} ${styles}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  photo,
  chip,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  photo?: PhotoT;
  chip?: { title: string; text: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Container className={`relative grid items-end gap-10 py-14 lg:py-20 ${photo ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div className="animate-rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1
            data-split
            className={`mt-5 font-semibold leading-[1] tracking-[-0.035em] text-navy text-balance ${
              photo ? "text-4xl sm:text-5xl lg:text-[3.6rem]" : "max-w-5xl text-5xl sm:text-6xl lg:text-[5rem]"
            }`}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {photo && (
          <div className="relative">
            <div data-clip className="overflow-hidden rounded-2xl">
              <Photo photo={photo} preload className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            {chip && (
              <div className="absolute -bottom-5 left-5 max-w-60 rounded-xl bg-navy px-4 py-3 text-white">
                <p className="text-sm font-semibold">{chip.title}</p>
                <p className="mt-0.5 text-xs text-white/60">{chip.text}</p>
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

/** Wide photo that unveils on scroll and drifts slightly (parallax). */
export function ImageBand({ photo, caption, className = "aspect-[16/9] lg:aspect-[21/9]" }: { photo: PhotoT; caption?: string; className?: string }) {
  return (
    <section className="pt-10 lg:pt-14">
      <Container>
        <div data-clip>
          <Photo photo={photo} preload className={`w-full ${className}`} sizes="(min-width: 1280px) 1216px, 100vw" />
        </div>
        {caption && <p className="mt-3 text-xs text-faint">{caption}</p>}
      </Container>
    </section>
  );
}

/** Two-column section row: small label on the left, content on the right. */
export function SplitRow({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <Container className={`grid gap-8 lg:grid-cols-12 ${className}`}>
      <div className="lg:col-span-3">
        <Eyebrow>{label}</Eyebrow>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </Container>
  );
}

/** Closing call-to-action: full-width dark band with oversized type. */
export function CtaBand() {
  return (
    <section className="grain overflow-hidden bg-navy text-white">
      <Container className="py-20 lg:py-28">
        <Eyebrow light>Start a project</Eyebrow>
        <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <h2 data-split className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem]">
            Got something in mind? Let&apos;s talk.
          </h2>
          <div data-reveal className="flex shrink-0 flex-col gap-4 lg:items-end">
            <ButtonLink href="/contact" variant="light">Book a free consultation</ButtonLink>
            <a href={site.phoneHref} className="text-sm text-white/60 transition hover:text-white">
              or call {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Kept for older imports */
export const CtaGlow = CtaBand;

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line py-5 [&[open]_.faq-icon]:rotate-45">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-medium text-navy">
            {f.q}
            <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:border-navy">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="mt-3 max-w-2xl pr-10 text-sm leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Card with an icon, title and text, numbered in the corner */
export function NumberedCard({
  index,
  icon: Icon,
  title,
  text,
}: {
  index?: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="group relative border-t border-navy/15 pt-6 transition-colors">
      <div className="flex items-start justify-between">
        <Icon className="h-6 w-6 text-navy transition-colors duration-300 group-hover:text-accent-500" />
        {index !== undefined && <span className="font-mono text-xs text-faint">{String(index).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-6 text-lg font-semibold tracking-tight text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}
