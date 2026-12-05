import type { Metadata } from "next";
import { Container, Hl, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

// Template text only — have the client review this with their legal adviser before launch.
const sections = [
  {
    h: "Information we collect",
    p: "When you contact us through our website, we collect the details you provide, such as your name, email address, phone number and message. We may also collect basic, non-identifying usage data to improve our website.",
  },
  {
    h: "How we use your information",
    p: "We use your information to respond to enquiries, provide our services, process job applications and, where you agree, send you relevant updates. We do not sell your personal information.",
  },
  {
    h: "Data security",
    p: "We take reasonable technical and organisational measures to protect your information from unauthorised access, loss or misuse.",
  },
  {
    h: "Your rights",
    p: "You may request access to, correction of, or deletion of the personal information we hold about you by contacting us.",
  },
  {
    h: "Contact",
    p: `For any privacy questions, email ${site.email} or call ${site.phone}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Privacy <Hl>Policy</Hl></>}
        text={`How ${site.name} collects, uses and protects your information.`}
      />
      <section className="py-10">
        <Container className="max-w-4xl">
          <ol className="glass divide-y divide-line rounded-3xl px-6 sm:px-10">
            {sections.map((s, i) => (
              <li key={s.h} className="grid gap-3 py-8 sm:grid-cols-12">
                <span className="text-sm font-semibold text-accent-500 sm:col-span-1 sm:pt-1">0{i + 1}</span>
                <div className="sm:col-span-11">
                  <h2 className="text-xl font-bold text-navy">{s.h}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
