"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/about", label: "The story" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const overlaysHero = pathname !== "/" && ["/about", "/music", "/live", "/journal", "/gallery", "/book"].some((route) => pathname === route || pathname.startsWith(route + "/"));

  const mobileMenu = open && typeof document !== "undefined"
    ? createPortal(
        <nav className="mobile-menu-portal" aria-label="Mobile navigation" id="primary-navigation">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>,
        document.body
      )
    : null;

  return (
    <>
      <header className={"site-header" + (overlaysHero ? " site-header--over-hero" : "") + (open ? " menu-open" : "")}>
        <Link href="/" className="wordmark" aria-label="Elliot Wren home">EW<span>.</span></Link>
        <nav className="nav-links" aria-label="Main navigation" id="desktop-navigation">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link className="header-cta" href="/book">Let’s talk <ArrowUpRight size={15}/></Link>
        <button ref={menuToggleRef} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation">
          {open ? <X/> : <Menu/>}
        </button>
      </header>
      {mobileMenu}
    </>
  );
}
