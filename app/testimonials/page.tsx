import type { Metadata } from "next";
import { ButtonLink, Container, CtaBand, Eyebrow, PageHero } from "@/components/ui";
import Photo from "@/components/Photo";
import { CountUp } from "@/components/ScrollUi";
import { photos } from "@/lib/images";
import { stats, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients say about working with Wrendford Technologies LLP.",
};

// Entries still holding "[placeholder]" text stay hidden until the client approves real ones.
const approved = testimonials.filter((t) => !t.name.startsWith("[") && !t.quote.startsWith("["));

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="In our clients' words."
        text="We measure our success by yours. Here's what the businesses we work with say about us."
      />

      {/* Stats */}
      <section className="border-b border-line">
        <Container>
          <dl data-stagger className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="py-10 sm:px-8 sm:first:pl-0">
                <dd className="text-6xl font-semibold tracking-[-0.05em] text-navy lg:text-7xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-3 text-sm text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Quotes */}
      <section className="py-24 lg:py-32">
        <Container className="space-y-20">
          {approved.map((t, i) => (
            <figure key={t.name + t.quote} data-reveal className="grid gap-8 lg:grid-cols-12">
              <div className="font-mono text-xs text-faint lg:col-span-3">{String(i + 1).padStart(2, "0")}</div>
              <div className="lg:col-span-9">
                <blockquote className="text-3xl font-medium leading-[1.15] tracking-[-0.025em] text-navy text-balance sm:text-4xl lg:text-[3.25rem]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-navy/15 pt-6 text-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-xs font-semibold text-white">
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{t.name}</span>
                    <span className="text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </Container>
      </section>

      {/* Share feedback */}
      <section className="pb-24 lg:pb-32">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Photo photo={photos.handshake} className="aspect-[16/10]" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div data-reveal className="lg:col-span-5 lg:pl-6">
            <Eyebrow>Worked with us?</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy">
              We&apos;d love to hear how it went.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Good or bad, your feedback helps us get better — and with your permission we&apos;ll share your story here.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="outline">Share your feedback</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
