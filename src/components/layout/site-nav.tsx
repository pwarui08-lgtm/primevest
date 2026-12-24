"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/dashboard", label: "My account" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/investment-opportunities", label: "Investment products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy/8 bg-white/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-navy focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
          onClick={() => setMenuOpen(false)}
          aria-label="PrimeVest home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-bold text-gold">
            PV
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight text-navy">
              PrimeVest
            </span>
            <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-navy/55 sm:block">
              INVEST SMART. BUILD TOMORROW.
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-navy/70 transition hover:text-royal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/login"
            className="rounded-xl bg-royal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold text-royal transition hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
          >
            Create account
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 text-navy transition hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-navy/10 bg-white px-5 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 font-medium text-navy hover:bg-cloud focus-visible:outline-2 focus-visible:outline-royal"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-royal px-4 py-3 text-center font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-center font-semibold text-royal focus-visible:outline-2 focus-visible:outline-royal"
            >
              Create account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
