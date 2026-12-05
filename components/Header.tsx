"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav, serviceGroups } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onHash = () => setHash(window.location.hash);
    onScroll();
    onHash();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && hash === href.slice(1);
    if (href === "/") return pathname === "/" && !hash;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || open ? "bg-bg/85 border-b border-line backdrop-blur-xl" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {nav.map((item) =>
            item.label === "Services" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 py-2 text-[13px] font-medium transition-colors ${
                    isActive(item.href) ? "text-navy" : "text-navy/75 hover:text-accent-500"
                  }`}
                >
                  {item.label} <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-xl border border-line bg-white p-2 shadow-xl shadow-navy/5">
                    {serviceGroups.map((g) => (
                      <Link key={g.id} href={`/services/${g.id}`} className="block rounded-xl px-4 py-3 hover:bg-surface-2">
                        <span className="block text-sm font-semibold text-navy">{g.title}</span>
                        <span className="mt-0.5 block text-xs text-muted">{g.items.map((i) => i.title.split(" (")[0]).slice(0, 2).join(", ")}…</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[13px] font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-navy after:transition-all ${
                  isActive(item.href) ? "text-navy after:w-full" : "text-navy/75 after:w-0 hover:text-accent-500"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 whitespace-nowrap rounded-full bg-navy px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-accent-500 sm:inline-flex"
          >
            Get a Free Consultation <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line xl:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:grid-cols-2" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 font-semibold ${isActive(item.href) ? "bg-accent-100 text-accent-600" : "text-navy"}`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-2 rounded-full bg-navy px-5 py-3.5 text-center font-semibold text-white sm:col-span-2">
              Get a Free Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
