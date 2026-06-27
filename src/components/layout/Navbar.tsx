"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}

const links = [
  { href: "/boutique", label: "Boutique" },
  { href: "/#about",   label: "À Propos" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Navbar bar ── always solid black, always on top ── */}
      <header className="sticky top-0 z-50 bg-black border-b border-[#111]">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="BRAMZ accueil">
            <div className="relative h-8 w-28 sm:h-9 sm:w-36">
              <Image
                src="/logo-dark.jpeg"
                alt="BRAMZ بْرَامْز"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs font-semibold uppercase tracking-widest text-[#AAA] hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href={process.env.NEXT_PUBLIC_INSTAGRAM || "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram BRAMZ"
              className="text-[#AAA] hover:text-white transition-colors hidden sm:block"
            >
              <InstagramIcon />
            </a>

            {/* Hamburger — always visible on mobile, stays in place */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              className="md:hidden text-white flex items-center justify-center w-9 h-9"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile full-screen overlay — sibling to header, NOT inside ── */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigation"
        >
          {/* Top bar mirrors the navbar exactly */}
          <div className="h-14 flex-shrink-0 flex items-center justify-between px-4 sm:px-6 border-b border-[#111]">
            <Link href="/" onClick={() => setOpen(false)} aria-label="BRAMZ accueil" className="flex-shrink-0">
              <div className="relative h-8 w-28 sm:h-9 sm:w-36">
                <Image
                  src="/logo-dark.jpeg"
                  alt="BRAMZ"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="text-white flex items-center justify-center w-9 h-9"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav links — centered in remaining space */}
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-xl font-display font-semibold uppercase tracking-widest text-white hover:text-[#AAA] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Bottom socials */}
          <div className="flex-shrink-0 flex items-center justify-center gap-6 py-8 border-t border-[#111]">
            <a
              href={process.env.NEXT_PUBLIC_INSTAGRAM || "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram BRAMZ"
              className="text-[#AAA] hover:text-white transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
