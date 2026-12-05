import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container, CtaBand, Faq, PageHero } from "@/components/ui";
import { faqGroups } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Wrendford Technologies' services, pricing, support and SEO timelines.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered."
        text="The things clients usually ask us before we start — about our services, pricing and how we work."
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          {/* Sticky topic list + contact */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <nav aria-label="FAQ topics" className="border-t border-navy/15">
              {faqGroups.map((g, i) => (
                <a
                  key={g.title}
                  href={`#${slug(g.title)}`}
                  className="group flex items-center justify-between border-b border-navy/15 py-4 text-navy"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg font-medium transition-transform duration-300 group-hover:translate-x-1">{g.title}</span>
                  </span>
                  <span className="text-xs text-faint">{g.items.length}</span>
                </a>
              ))}
            </nav>

            <div className="grain mt-10 hidden overflow-hidden rounded-2xl bg-navy p-7 text-white lg:block">
              <p className="text-xl font-semibold tracking-tight">Can&apos;t find your answer?</p>
              <p className="mt-2 text-sm text-white/60">Talk to us directly — we reply within 24 business hours.</p>
              <a href={site.phoneHref} className="mt-6 block text-sm transition hover:text-accent-300">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="mt-1 block break-all text-sm transition hover:text-accent-300">{site.email}</a>
            </div>
          </aside>

          {/* Questions */}
          <div className="space-y-20 lg:col-span-8">
            {faqGroups.map((g, i) => (
              <div key={g.title} id={slug(g.title)} className="scroll-mt-28">
                <div className="mb-6 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
                  <h2 data-split className="text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-4xl">{g.title}</h2>
                </div>
                <div data-reveal>
                  <Faq items={g.items} />
                </div>
              </div>
            ))}

            <a href={`mailto:${site.email}`} className="group flex items-center justify-between rounded-2xl bg-surface-2 p-7 lg:hidden">
              <span>
                <span className="block font-semibold text-navy">Can&apos;t find your answer?</span>
                <span className="text-sm text-muted">Email us — we reply within 24 business hours.</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-navy" />
            </a>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
