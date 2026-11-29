import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "CineKatalog - Katalog Film",
  description: "Katalog film sederhana dengan Next.js 16 App Router",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Suspense fallback={<nav className="navbar" />}>
          <Navbar />
        </Suspense>
        <main className="container">{children}</main>
        <footer className="footer">© 2026 CineKatalog — Tugas Terstruktur Next.js</footer>
      </body>
    </html>
  );
}