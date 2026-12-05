import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink, Container, CtaBand, Eyebrow, Faq, Hl, PageHero, SectionHeading } from "@/components/ui";
import Photo from "@/components/Photo";
import { groupIcons, serviceIcons } from "@/components/icons";
import { process, serviceDetails } from "@/lib/content";
import { faqs, serviceGroups } from "@/lib/site";
import { photos } from "@/lib/images";

export function generateStaticParams() {
  return serviceGroups.map((g) => ({ slug: g.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const group = serviceGroups.find((g) => g.id === slug);
  if (!group) return {};
  return {
    title: group.title,
    description: `${group.summary} ${group.items.map((i) => i.title).join(", ")} — Wrendford Technologies LLP, Mohali.`,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const group = serviceGroups.find((g) => g.id === slug);
  const detail = serviceDetails[slug];
  if (!group || !detail) notFound();

  const others = serviceGroups.filter((g) => g.id !== slug);
  const [first, ...rest] = group.title.split(" ");

  return (
    <>
      <PageHero
        eyebrow={`Service ${group.tag}`}
        title={
          <>
            {first} <Hl>{rest.join(" ")}</Hl>
          </>
        }
        text={detail.intro}
        photo={detail.hero}
        chip={{ title: group.title.replace(" (Search Engine Optimization)", ""), text: group.summary }}
      >
        <ButtonLink href="/contact">Get a Free Consultation</ButtonLink>
      </PageHero>

      {/* What's included */}
      <section className="py-14">
        <Container>
          <SectionHeading eyebrow="What's Included" title={<>Everything you need, <Hl>end to end</Hl></>} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {group.items.map((it, i) => {
              const Icon = serviceIcons[it.title];
              return (
                <article key={it.title} className="glass group grid overflow-hidden rounded-3xl p-1.5 sm:grid-cols-[0.9fr_1.1fr]">
                  <Photo
                    photo={detail.itemPhotos[i]}
                    className="aspect-[4/3] !p-0 !shadow-none sm:aspect-auto sm:min-h-52"
                    imgClassName="transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 22vw, 100vw"
                  />
                  <div className="p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-100 text-accent-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-navy">{it.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Why us + benefits */}
      <section className="py-10">
        <Container className="glass-blue grid items-center gap-8 rounded-3xl p-2 lg:grid-cols-2">
          <Photo photo={photos.team} className="aspect-[16/11] !shadow-none" sizes="(min-width: 1024px) 45vw, 100vw" />
          <div className="p-6 sm:p-8">
            <Eyebrow>Why Wrendford</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy">What you get with us</h2>
            <ul className="mt-6 space-y-3.5">
              {detail.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] text-navy">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-14">
        <Container>
          <SectionHeading eyebrow="How We Work" title="A clear, transparent process" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="glass relative rounded-2xl p-6">
                <span className="text-4xl font-bold text-accent-grad">{p.step}</span>
                <h3 className="mt-4 text-base font-semibold text-navy">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Other services + FAQ */}
      <section className="py-10">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Explore More" title="Other services" />
            <div className="mt-6 space-y-4">
              {others.map((g) => {
                const Icon = groupIcons[g.id as keyof typeof groupIcons];
                return (
                  <Link key={g.id} href={`/services/${g.id}`} className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-navy">{g.title}</span>
                      <span className="block text-sm text-muted">{g.summary}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-accent-500 transition group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <div className="mt-6">
              <Faq items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
