import type { Metadata } from "next";
import { ArrowUpRight, Coffee, GraduationCap, Sparkles, Wallet } from "lucide-react";
import { ButtonLink, Container, Eyebrow, NumberedCard, PageHero } from "@/components/ui";
import { jobs, site } from "@/lib/site";
import Photo from "@/components/Photo";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Join the team at Wrendford Technologies LLP in Mohali. Explore openings for developers, SEO specialists and business development roles.",
};

const perks = [
  { icon: GraduationCap, title: "Growth opportunities", text: "We invest in your professional development." },
  { icon: Sparkles, title: "Modern tools", text: "Work with the latest tools and technologies." },
  { icon: Coffee, title: "Work-life balance", text: "We value your personal time as much as your professional output." },
  { icon: Wallet, title: "Competitive pay", text: "We recognise and reward talent." },
];

const applyHref = (title: string) => `mailto:${site.email}?subject=${encodeURIComponent(`Application for ${title}`)}`;

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Come build things with us in Mohali."
        text="We're looking for curious, driven people who like learning on the job. Small team, real responsibility, and work you can point to."
      >
        <ButtonLink href="#openings">See open roles</ButtonLink>
        <span className="self-center text-sm text-muted">{jobs.length} positions open</span>
      </PageHero>

      {/* Photo trio */}
      <section className="pt-10 lg:pt-14">
        <Container className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 sm:col-span-5 sm:mt-20">
            <Photo photo={photos.collaboration} preload className="aspect-[4/5]" sizes="(min-width: 640px) 40vw, 100vw" />
          </div>
          <div className="col-span-12 sm:col-span-7">
            <Photo photo={photos.team} preload className="aspect-[4/3]" sizes="(min-width: 640px) 58vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* Perks */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Eyebrow>Why work here</Eyebrow>
            </div>
            <h2 data-split className="text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy sm:text-6xl lg:col-span-9">
              Learning, good tools, and evenings that are yours.
            </h2>
          </div>
          <div data-stagger className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {perks.map((p, i) => (
              <NumberedCard key={p.title} index={i + 1} icon={p.icon} title={p.title} text={p.text} />
            ))}
          </div>
        </Container>
      </section>

      {/* Openings */}
      <section id="openings" className="scroll-mt-24 border-t border-line py-24 lg:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Open positions</Eyebrow>
              <h2 data-split className="mt-4 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-navy sm:text-6xl">
                Current openings
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted">Click a role to email us your resume — the subject line is filled in for you.</p>
          </div>

          <ol data-stagger className="mt-14 border-t border-navy/15">
            {jobs.map((job, i) => (
              <li key={job.title}>
                <a
                  href={applyHref(job.title)}
                  className="group relative grid items-center gap-4 overflow-hidden border-b border-navy/15 py-8 md:grid-cols-12 md:gap-8"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                  <span className="relative font-mono text-xs text-faint transition-colors group-hover:text-white/50 md:col-span-1 md:pl-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative text-2xl font-semibold tracking-[-0.03em] text-navy transition-colors group-hover:text-white sm:text-3xl md:col-span-6">
                    {job.title}
                  </h3>
                  <p className="relative text-sm text-muted transition-colors group-hover:text-white/70 md:col-span-4">
                    {job.exp} · {job.location} · {job.type}
                  </p>
                  <span className="relative flex md:col-span-1 md:justify-end md:pr-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 text-navy transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Speculative applications */}
      <section className="grain overflow-hidden bg-navy text-white">
        <Container className="py-20 lg:py-28">
          <Eyebrow light>Don&apos;t see your role?</Eyebrow>
          <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <h2 data-split className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              Send us your resume anyway.
            </h2>
            <div data-reveal className="flex shrink-0 flex-col gap-3 lg:items-end">
              <a
                href={applyHref("[Job Title]")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-accent-500 hover:text-white"
              >
                Email your resume <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-white/55">
                {site.email} — subject &ldquo;Application for [Job Title]&rdquo;
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
