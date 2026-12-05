import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Wrendford Technologies LLP in Mohali, Punjab. Call +91-9877959299 or send us a message for a free consultation.",
};

export default function ContactPage() {
  const rows = [
    { label: "Call", value: <a href={site.phoneHref} className="transition hover:text-accent-500">{site.phone}</a> },
    { label: "Email", value: <a href={`mailto:${site.email}`} className="break-all transition hover:text-accent-500">{site.email}</a> },
    {
      label: "Visit",
      value: (
        <>
          {site.address.line1}
          <br />
          {site.address.line2}
          <br />
          {site.address.line3}
        </>
      ),
    },
    { label: "Hours", value: site.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're working on."
        text="Fill out the form or give us a call. We usually respond within 24 business hours — and the first consultation is free."
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <dl data-stagger className="border-t border-navy/15 lg:col-span-4">
            {rows.map(({ label, value }) => (
              <div key={label} className="border-b border-navy/15 py-6">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{label}</dt>
                <dd className="mt-2 text-lg font-medium leading-snug text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div data-clip className="overflow-hidden rounded-2xl bg-surface-2">
            <iframe
              title="Wrendford Technologies office location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-[440px] w-full grayscale-[0.85] contrast-[1.05] transition duration-700 hover:grayscale-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
