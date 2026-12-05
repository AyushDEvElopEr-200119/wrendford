import Link from "next/link";
import { LogoMark } from "./Logo";
import { SocialIcon } from "./Social";
import { quickLinks, site, socials } from "@/lib/site";

/** Dark footer that continues straight on from the closing CTA band. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 border-t border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Wrendford Technologies home">
              <LogoMark className="h-8 w-11" />
              <span className="text-xl font-semibold tracking-tight">Wrendford</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Software, digital marketing and SEO for growing businesses. Mohali, Punjab.
            </p>
          </div>

          <FooterCol title="Office" className="lg:col-span-3">
            <address className="not-italic">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </address>
            <p className="mt-3 text-white/40">{site.hours}</p>
          </FooterCol>

          <FooterCol title="Contact" className="lg:col-span-3">
            <a href={site.phoneHref} className="block transition hover:text-white">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="mt-2 block break-all transition hover:text-white">{site.email}</a>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
          </FooterCol>

          <FooterCol title="Pages" className="lg:col-span-2">
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </FooterCol>
        </div>

        <div aria-hidden="true" className="select-none overflow-hidden">
          <p data-reveal className="translate-y-[0.18em] text-center text-[18vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.06] xl:text-[13.5rem]">
            Wrendford
          </p>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
          <span>© {year} {site.name}. All rights reserved.</span>
          <Link href="/privacy-policy" className="transition hover:text-white">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`text-sm leading-relaxed text-white/70 ${className}`}>
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">{title}</h3>
      {children}
    </div>
  );
}
