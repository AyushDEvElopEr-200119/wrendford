import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, CtaBand, PageHero } from "@/components/ui";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected software, web, digital marketing and SEO projects delivered by Wrendford Technologies LLP.",
};

const isPlaceholder = (s?: string) => !s || s.startsWith("[");

export default function PortfolioPage() {
  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Software, websites and campaigns we've shipped."
        text="A look at the work we have built for businesses like yours — and what it did for them."
      >
        <ButtonLink href="/contact">Start your project</ButtonLink>
      </PageHero>

      <section className="border-b border-line">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-6 text-sm text-muted">
          <span className="font-mono text-xs text-faint">{String(projects.length).padStart(2, "0")} projects</span>
          {categories.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="space-y-24 lg:space-y-36">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <div data-clip className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
                    <div data-parallax="0.1" className="absolute inset-x-0 -bottom-[6%] -top-[6%]">
                      <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                    </div>
                  </div>
                </div>
                <div data-reveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <div className="flex items-center justify-between border-b border-navy/15 pb-4 text-xs">
                    <span className="font-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="uppercase tracking-[0.14em] text-muted">{p.category}</span>
                  </div>
                  <h2 className="mt-8 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-navy sm:text-4xl">{p.title}</h2>
                  {!isPlaceholder(p.client) && <p className="mt-2 text-sm text-muted">for {p.client}</p>}
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  {"result" in p && p.result && (
                    <div className="mt-8 border-t border-navy/15 pt-5">
                      <p className="text-xs uppercase tracking-[0.14em] text-faint">Result</p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-accent-500">{p.result}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <section className="border-t border-line py-20">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-2xl font-medium tracking-[-0.02em] text-navy">
            Want the details on any of these? We&apos;re happy to walk you through the project on a call.
          </p>
          <Link href="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy">
            Ask about a project
            <span className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 transition-all duration-300 group-hover:rotate-45 group-hover:bg-navy group-hover:text-white">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
