"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/about", label: "The story" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Elliot Wren home">EW<span>.</span></Link>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      </nav>
      <Link className="header-cta" href="/book">Let’s talk <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}