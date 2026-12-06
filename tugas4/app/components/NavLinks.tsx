'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DAFTAR_LINK = [
  { href: '/', label: 'Katalog Film' },
  { href: '/referensi', label: 'Referensi Film (API Publik)' },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
      {DAFTAR_LINK.map((link) => {
        const aktif =
          link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-full px-3.5 py-1.5 transition ${
              aktif
                ? 'bg-white/15 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/api/film"
        target="_blank"
        className="rounded-full border border-amber-400/60 px-3.5 py-1.5 text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
      >
        JSON API
      </Link>
    </div>
  );
}