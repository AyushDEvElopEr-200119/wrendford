import type { Metadata } from "next";
import { Gem, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { ButtonLink, Container, CtaBand, Eyebrow, ImageBand, NumberedCard, PageHero, SplitRow } from "@/components/ui";
import Photo from "@/components/Photo";
import { photos } from "@/lib/images";
import { site, stats } from "@/lib/site";
import { CountUp } from "@/components/ScrollUi";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Wrendford Technologies LLP is an IT and consultancy firm in Mohali, Punjab delivering software, digital marketing and SEO solutions.",
};

const values = [
  { icon: Lightbulb, title: "Innovation", text: "We embrace the latest technologies to solve complex problems." },
  { icon: ShieldCheck, title: "Transparency", text: "Clear communication and honest reporting at every step." },
  { icon: Gem, title: "Excellence", text: "We deliver quality that exceeds expectations." },
  { icon: Users, title: "Client-Centricity", text: "Your success is our primary metric of performance." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="An IT and marketing firm that sticks around after launch."
        text="Wrendford Technologies LLP helps businesses navigate the digital landscape — and stay ahead of the competition."
      >
        <ButtonLink href="/contact">Work with us</ButtonLink>
        <ButtonLink href="/portfolio" variant="text">See our work</ButtonLink>
      </PageHero>

      <ImageBand photo={photos.office} />

      {/* Who we are */}
      <section className="py-24 lg:py-32">
        <SplitRow label="Who we are">
          <p data-words className="text-3xl font-medium leading-[1.2] tracking-[-0.025em] text-navy sm:text-4xl lg:text-[2.75rem]">
            Wrendford Technologies LLP is an IT and consultancy firm based in Mohali, Punjab. We deliver service-based
            technology projects and digital marketing — software, websites, campaigns and search — from one team.
          </p>
          <div data-reveal className="mt-12 grid gap-8 border-t border-navy/15 pt-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-5xl font-semibold tracking-[-0.04em] text-navy">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </SplitRow>
      </section>

      {/* Vision & mission */}
      <section className="grain bg-navy py-24 text-white lg:py-32">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          {[
            {
              label: "Our vision",
              text: "To be a global leader in technology and digital consulting, recognised for innovation, integrity and exceptional client service.",
            },
            {
              label: "Our mission",
              text: "To empower businesses with scalable IT solutions and data-driven marketing that drive tangible growth and operational efficiency.",
            },
          ].map(({ label, text }, i) => (
            <div key={label} data-reveal data-delay={i * 0.1} className="border-t border-white/15 pt-8">
              <Eyebrow light>{label}</Eyebrow>
              <p className="mt-6 text-2xl font-medium leading-[1.3] tracking-[-0.02em] sm:text-3xl">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Eyebrow>Our values</Eyebrow>
            </div>
            <h2 data-split className="text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy sm:text-6xl lg:col-span-9">
              Four rules we hold ourselves to on every project.
            </h2>
          </div>
          <div data-stagger className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {values.map((v, i) => (
              <NumberedCard key={v.title} index={i + 1} icon={v.icon} title={v.title} text={v.text} />
            ))}
          </div>
        </Container>
      </section>

      {/* Photo collage */}
      <section className="pb-24 lg:pb-32">
        <Container className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 sm:col-span-7">
            <Photo photo={photos.meeting} className="aspect-[4/3]" sizes="(min-width: 640px) 58vw, 100vw" />
          </div>
          <div className="col-span-6 sm:col-span-5 sm:mt-24">
            <Photo photo={photos.developer} className="aspect-[3/4]" sizes="(min-width: 640px) 40vw, 50vw" />
          </div>
          <div className="col-span-6 flex flex-col justify-end sm:col-span-5 sm:col-start-2">
            <div className="rounded-2xl bg-surface-2 p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-faint">Office</p>
              <p className="mt-3 text-sm leading-relaxed text-navy">
                {site.address.line1}, {site.address.line2}, {site.address.line3}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership quote */}
      <section className="border-t border-line py-24 lg:py-32">
        <SplitRow label="From our leadership">
          <figure data-reveal>
            <blockquote className="text-3xl font-medium leading-[1.15] tracking-[-0.025em] text-navy text-balance sm:text-4xl lg:text-[3.25rem]">
              &ldquo;We don&apos;t just build software or run campaigns; we build partnerships. We&apos;re committed to the
              growth and stability of every client we serve.&rdquo;
            </blockquote>
            <figcaption className="mt-10 border-t border-navy/15 pt-6 text-sm text-muted">Leadership, {site.name}</figcaption>
          </figure>
        </SplitRow>
      </section>

      <CtaBand />
    </>
  );
}
