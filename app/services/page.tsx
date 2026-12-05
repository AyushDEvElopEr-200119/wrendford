import type { Metadata } from "next";
import { ButtonLink, Container, CtaBand, Eyebrow, Faq, Hl, NumberedCard, PageHero, SectionHeading } from "@/components/ui";
import { photos } from "@/lib/images";
import { groupIcons, serviceIcons } from "@/components/icons";
import { ChartArt, LaptopArt, MagnifierArt } from "@/components/art/scenes";
import { serviceGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web development, cloud consulting, social media, PPC, content marketing, and on-page, off-page, technical and local SEO services.",
};

const art = { "it-services": LaptopArt, "digital-marketing": ChartArt, seo: MagnifierArt } as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={<>Our Comprehensive <Hl>Services</Hl></>}
        text="From the code that runs your business to the campaigns and search rankings that grow it — one team, end to end."
        photo={photos.developers}
        chip={{ title: "12+ specialist services", text: "IT, digital marketing and SEO under one roof." }}
      />

      {/* jump nav */}
      <div className="sticky top-20 z-30 py-3">
        <Container>
          <div className="glass flex gap-2 overflow-x-auto rounded-full p-1.5">
            {serviceGroups.map((g) => {
              const Icon = groupIcons[g.id as keyof typeof groupIcons];
              return (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-navy transition hover:bg-navy hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {g.title.replace(" (Search Engine Optimization)", "")}
                </a>
              );
            })}
          </div>
        </Container>
      </div>

      {serviceGroups.map((g) => {
        const Art = art[g.id as keyof typeof art];
        return (
          <section key={g.id} id={g.id} className="scroll-mt-40 py-10">
            <Container>
              <div className="glass-blue grid items-center gap-6 overflow-hidden rounded-3xl p-8 sm:p-10 lg:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <Eyebrow>Service {g.tag}</Eyebrow>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{g.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{g.summary}</p>
                  <div className="mt-6">
                    <ButtonLink href={`/services/${g.id}`} size="sm">View Service Details</ButtonLink>
                  </div>
                </div>
                <Art className="mx-auto hidden w-full max-w-xs lg:block" />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((it, i) => (
                  <NumberedCard key={it.title} index={i + 1} icon={serviceIcons[it.title]} title={it.title} text={it.text} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions about working with us?"
              text="Here are answers to the questions we hear most. Anything else — just ask."
            />
          </div>
          <div className="lg:col-span-7">
            <Faq />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
