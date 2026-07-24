"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Sticky mobile reservation action — appears after the hero, never on the
 * reservations page itself. */
export function MobileReserveBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/reservations") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-4 transition-all duration-500 lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <Link
        href="/reservations"
        className="flex items-center justify-center gap-3 border border-brass/40 bg-obsidian/90 px-6 py-4 text-[0.8125rem] font-medium tracking-[0.16em] uppercase text-ivory backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden />
        Reserve a Table
      </Link>
    </div>
  );
}
