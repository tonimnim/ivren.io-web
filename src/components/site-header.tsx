"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { headerNav } from "@/lib/nav";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    // Lock background scroll while the mobile sheet is open.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close the menu when the route changes, without an extra render pass.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-canvas transition-colors duration-200 ${
        scrolled || menuOpen ? "border-hairline" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[60px] w-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-16">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {headerNav.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[13.5px] font-medium transition-colors duration-150 ${
                  active ? "text-ink" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/get-started"
            className="inline-flex h-9 items-center rounded-[9px] bg-accent px-3.5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-accent-strong"
          >
            Get started
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-[10px] text-ink transition-colors duration-150 hover:bg-surface-2 md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path
              d={menuOpen ? "M4 4l12 12M16 4L4 16" : "M2.5 6.5h15M2.5 13.5h15"}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="h-[calc(100dvh-61px)] overflow-y-auto bg-canvas px-5 pt-4 pb-8 md:hidden">
          <nav className="flex flex-col">
            {headerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2.5 text-[2rem] leading-tight font-semibold tracking-[-0.04em] text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/get-started"
            className="mt-6 flex h-12 items-center justify-center rounded-[10px] bg-accent px-4 text-[15px] font-semibold text-white"
          >
            Get started
          </Link>
        </div>
      )}
    </header>
  );
}
