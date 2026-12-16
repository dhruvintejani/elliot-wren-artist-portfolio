"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "The story" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Elliot Wren home">EW<span>.</span></Link>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation" id="primary-navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "active" : undefined}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/book">Let’s talk <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation">
        {open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}