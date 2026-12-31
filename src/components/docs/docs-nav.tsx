"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsGroups } from "@/lib/nav";

function item(active: boolean) {
  return `block rounded-md px-2.5 py-1.5 text-sm transition-colors duration-150 ${
    active
      ? "bg-surface-2 font-medium text-ink"
      : "text-ink-secondary hover:text-ink"
  }`;
}

/** Every docs page by group, in the sidebar and in the phone drawer. */
export function DocsNavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  // A page low in the list is opened with its entry in view. Only the list
  // scrolls, never the page.
  useEffect(() => {
    const list = nav.current?.parentElement;
    const link = nav.current?.querySelector('[aria-current="page"]');
    if (!list || !link) return;
    const box = list.getBoundingClientRect();
    const at = link.getBoundingClientRect();
    if (at.top < box.top || at.bottom > box.bottom) {
      list.scrollTop += at.top - box.top - box.height / 3;
    }
  }, [pathname]);

  return (
    <nav ref={nav} aria-label="Docs">
      <Link
        href="/docs"
        onClick={onNavigate}
        aria-current={pathname === "/docs" ? "page" : undefined}
        className={item(pathname === "/docs")}
      >
        Ivren docs
      </Link>
      {docsGroups.map((group) => (
        <div key={group.title} className="mt-6">
          <p className="px-2.5 py-1.5 text-sm font-medium text-ink">
            {group.title}
          </p>
          <ul className="ml-2.5 space-y-0.5 border-l border-hairline-soft pl-1.5">
            {group.pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  onClick={onNavigate}
                  aria-current={pathname === page.href ? "page" : undefined}
                  className={item(pathname === page.href)}
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
