"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/restaurant", label: "The Restaurant" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/gifts", label: "Gifts" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "bg-obsidian/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-brass focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="display text-xl tracking-[0.28em] text-ivory"
          aria-label="AURELIA — home"
        >
          AURELIA
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-300 hover:text-brass ${
                pathname === item.href ? "text-brass" : "text-stone"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            className="border border-brass/60 px-5 py-2.5 text-[0.8125rem] tracking-[0.14em] uppercase text-ivory transition-colors duration-300 hover:bg-brass hover:text-obsidian"
          >
            Reserve a Table
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span
            className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-nav"
        className={`lg:hidden ${open ? "block" : "hidden"} h-[calc(100dvh-5rem)] overflow-y-auto bg-obsidian px-6 pb-12 pt-6`}
      >
        <nav aria-label="Primary mobile" className="flex flex-col gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className="display border-b border-ivory/10 py-4 text-3xl text-ivory transition-colors hover:text-brass"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center justify-center bg-brass px-8 py-4 text-[0.8125rem] font-medium tracking-[0.14em] uppercase text-obsidian"
          >
            Reserve a Table
          </Link>
        </nav>
      </div>
    </header>
  );
}
