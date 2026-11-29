"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/film", label: "Katalog Film" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname() ?? "";

  const isActive = (href: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="navbar">
      <span className="brand">🎬 CineKatalog</span>
      <ul>
        {menu.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={isActive(item.href) ? "link active" : "link"}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}