import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, CtaBand, Eyebrow, Faq } from "@/components/ui";
import { CountUp } from "@/components/ScrollUi";
import Testimonials from "@/components/Testimonials";
import HeroScroll from "@/components/HeroScroll";
import Photo from "@/components/Photo";
import ServiceList from "@/components/home/ServiceList";
import ProcessScroll from "@/components/home/ProcessScroll";
import { photos } from "@/lib/images";
import { process, projects, serviceDetails } from "@/lib/content";
import { serviceGroups, site, stats } from "@/lib/site";

const marquee = [
  "Custom Software",
  "Web Development",
  "Cloud Consulting",
  "Social Media",
  "Pay-Per-Click",
  "Content",
  "Email Campaigns",
  "Technical SEO",
  "Local SEO",
];

const processDetail: Record<string, string> = {
  "01": "A call or a visit to our Mohali office. No pitch deck — we ask questions until we understand how you make money.",
  "02": "You get a written scope, a timeline and a fixed price or monthly retainer before any work begins.",
  "03": "Weekly check-ins and a staging link you can open any time. Nothing goes live without your sign-off.",
  "04": "Monthly reports in plain language, and a person who picks up the phone when something needs fixing.",
};

export default function Home() {
  const serviceRows = serviceGroups.map((g) => ({
    id: g.id,
    title: g.title.replace(" (Search Engine Optimization)", ""),
    items: g.items.map((i) => i.title.replace(/ \(.*\)/, "")),
    photo: serviceDetails[g.id].hero,
  }));

  return (
    <>
      {/* ───────── HERO (video grows to full screen on scroll) ───────── */}
      <HeroScroll
        left={
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Software · Marketing · SEO — Mohali, India
            </p>
            <h1 className="mt-6 text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-navy sm:text-6xl lg:text-[4.25rem]">
              We build the tech and the traffic your business runs on.
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Wrendford is a small team of engineers and marketers. We write custom software, run digital campaigns
              and get you found on Google — and we stay on after launch.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="/contact">Get a free consultation</ButtonLink>
              <ButtonLink href="/portfolio" variant="text">See our work</ButtonLink>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-navy/15 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="text-3xl font-semibold tracking-tight text-navy">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-1 text-xs text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </>
        }
      />

      {/* ───────── MARQUEE ───────── */}
      <section aria-label="What we do" className="overflow-hidden border-y border-line py-7">
        <div data-marquee className="flex whitespace-nowrap">
          <div className="flex shrink-0">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {marquee.map((m) => (
                  <span key={m} className="flex items-center text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-6xl">
                    <span className="px-8">{m}</span>
                    <span className="h-3 w-3 rounded-full bg-accent-500" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section className="py-24 lg:py-36">
        <Container>
          <Eyebrow>About us</Eyebrow>
          <p data-words className="mt-8 max-w-5xl text-3xl font-medium leading-[1.2] tracking-[-0.025em] text-navy sm:text-4xl lg:text-[3.1rem]">
            Most businesses don&apos;t need more technology. They need the right piece, built properly, by people who
            explain what they&apos;re doing. That&apos;s the job we took on when we started Wrendford.
          </p>

          <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Photo photo={photos.team} className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
            <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pl-6">
              <div data-reveal>
                <p className="text-[15px] leading-relaxed text-muted">
                  We&apos;re based in Sector 75, Mohali, and work with businesses across Punjab and beyond. One team handles
                  your website, your software, your ads and your search rankings — so nothing gets lost between
                  agencies.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/about" variant="outline" size="sm">More about us</ButtonLink>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Photo photo={photos.developers} className="aspect-[3/4]" sizes="(min-width: 1024px) 18vw, 50vw" />
                <div className="flex flex-col justify-end rounded-2xl bg-navy p-5 text-white">
                  <p className="text-sm text-white/60">Visit us</p>
                  <p className="mt-2 text-sm leading-relaxed">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section className="pb-24 lg:pb-36">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Services</Eyebrow>
              <h2 data-split className="mt-4 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy sm:text-6xl">
                Three things,
                <br />
                done well.
              </h2>
            </div>
            <ButtonLink href="/services" variant="text">All services</ButtonLink>
          </div>
          <ServiceList rows={serviceRows} />
        </Container>
      </section>

      {/* ───────── PROCESS (pins and scrolls sideways on desktop) ───────── */}
      <ProcessScroll
        steps={process.map((p) => ({ ...p, detail: processDetail[p.step] ?? "" }))}
        intro={
          <>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              <span className="h-px w-8 bg-white/40" />
              How we work
            </span>
            <h2 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
              No surprises, from first call to final invoice.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Every project follows the same four steps, whether it&apos;s a landing page or a six-month build.
            </p>
          </>
        }
      />

      {/* ───────── WORK ───────── */}
      <section id="portfolio" className="scroll-mt-24 py-24 lg:py-36">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 data-split className="mt-4 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy sm:text-6xl">
                Recent projects
              </h2>
            </div>
            <ButtonLink href="/portfolio" variant="text">View portfolio</ButtonLink>
          </div>

          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.slice(0, 4).map((p, i) => (
              <Link key={p.title} href="/portfolio" className={`group block ${i % 2 === 1 ? "md:mt-28" : ""}`}>
                <div data-clip className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
                  <div data-parallax="0.1" className="absolute inset-x-0 -bottom-[6%] -top-[6%]">
                    <Image
                      src={p.photo.src}
                      alt={p.photo.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                  {p.result && (
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy">
                      {p.result}
                    </span>
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-faint">{p.category}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy sm:text-2xl">{p.title}</h3>
                  </div>
                  <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-navy transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── TESTIMONIAL ───────── */}
      <section id="testimonials" className="scroll-mt-24 border-t border-line py-24 lg:py-32">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow>Client word</Eyebrow>
          </div>
          <div data-reveal className="lg:col-span-9">
            <Testimonials />
          </div>
        </Container>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="scroll-mt-24 pb-24 lg:pb-32">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 data-split className="mt-4 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy">
              Questions we hear a lot
            </h2>
            <p className="mt-5 text-sm text-muted">
              Something else?{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-navy underline underline-offset-4">
                Email us
              </a>
              .
            </p>
          </div>
          <div data-reveal className="lg:col-span-8">
            <Faq />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
