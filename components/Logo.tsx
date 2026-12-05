import Link from "next/link";

export function LogoMark({ className = "h-9 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f86ff" />
          <stop offset="1" stopColor="#1a4fe0" />
        </linearGradient>
        <linearGradient id="logo-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9dbcff" />
          <stop offset="1" stopColor="#4f86ff" />
        </linearGradient>
      </defs>
      <path d="M0 2h10l8 22-5 9z" fill="url(#logo-a)" />
      <path d="M13 33l11-27 6 15-6 12z" fill="url(#logo-b)" />
      <path d="M24 33l12-31h10L35 33z" fill="url(#logo-a)" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Wrendford Technologies home">
      <LogoMark />
      <span className="leading-none">
        <span className="block text-[1.35rem] font-bold tracking-tight text-navy">Wrendford</span>
        <span className="mt-0.5 block text-[11px] font-medium text-muted">Technologies LLP</span>
      </span>
    </Link>
  );
}
