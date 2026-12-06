import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import NavLinks from './components/NavLinks';

export const metadata: Metadata = {
  title: 'Katalog Film - Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        <nav className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-amber-400 to-orange-500 text-sm font-black text-slate-950">
                K
              </span>
              <span className="text-base font-extrabold tracking-tight text-white">
                Katalog<span className="text-amber-400">Film</span>
              </span>
            </div>
            <Suspense fallback={null}>
              <NavLinks />
            </Suspense>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}