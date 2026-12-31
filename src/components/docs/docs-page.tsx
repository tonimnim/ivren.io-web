"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsGroups, docsNav } from "@/lib/nav";

/** The group a page belongs to, above its title. */
export function DocsPageHead() {
  const pathname = usePathname();
  const group = docsGroups.find((g) =>
    g.pages.some((p) => p.href === pathname),
  );
  if (!group) return null;
  return <p className="mb-2 text-sm text-ink-secondary">{group.title}</p>;
}

const ORDER = [{ title: "Ivren docs", href: "/docs" }, ...docsNav];

/** The pages before and after this one, in sidebar order. */
export function DocsPager() {
  const pathname = usePathname();
  const at = ORDER.findIndex((p) => p.href === pathname);
  if (at < 0) return null;
  const previous = ORDER[at - 1];
  const next = ORDER[at + 1];
  return (
    <nav
      aria-label="Previous and next page"
      className="mt-14 flex justify-between gap-6 border-t border-hairline-soft pt-6"
    >
      {previous && (
        <Link href={previous.href} className="group text-sm">
          <span className="block text-ink-label">Previous</span>
          <span className="mt-1 block font-medium text-ink-secondary group-hover:text-ink">
            {previous.title}
          </span>
        </Link>
      )}
      {next && (
        <Link href={next.href} className="group ml-auto text-right text-sm">
          <span className="block text-ink-label">Next</span>
          <span className="mt-1 block font-medium text-ink-secondary group-hover:text-ink">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
