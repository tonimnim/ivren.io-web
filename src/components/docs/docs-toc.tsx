"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Copy } from "lucide-react";
import { toMarkdown } from "@/lib/docs-markdown";

type Heading = { id: string; text: string; level: number };

/**
 * The page's headings, read from the page itself, and the one being read.
 * Read again on every route change: this layout outlives the page.
 */
function useHeadings() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLHeadingElement>(
        "[data-docs-content] h2[id], [data-docs-content] h3[id]",
      ),
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(
      nodes.map((n) => ({
        id: n.id,
        text: n.textContent ?? "",
        level: n.tagName === "H3" ? 3 : 2,
      })),
    );

    // The last heading above the reading line; at the foot of the page, the
    // last one, which may never reach it.
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
      const passed = nodes.filter((n) => n.getBoundingClientRect().top < 130);
      const current = atEnd ? nodes.at(-1) : (passed.at(-1) ?? nodes[0]);
      setActiveId(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return { headings, activeId };
}

function HeadingLinks({
  headings,
  activeId,
  onNavigate,
}: {
  headings: Heading[];
  activeId: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="space-y-2">
      {headings.map((h) => (
        <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
          <a
            href={`#${h.id}`}
            onClick={onNavigate}
            aria-current={activeId === h.id ? "location" : undefined}
            className={`block text-sm leading-5 transition-colors duration-150 ${
              activeId === h.id
                ? "font-medium text-ink"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

function CopyMarkdown() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        const page = document.querySelector("[data-docs-content]");
        if (!page) return;
        try {
          await navigator.clipboard.writeText(toMarkdown(page));
        } catch {
          return;
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-2.5 py-1.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
    >
      {copied ? (
        <Check className="size-4" aria-hidden />
      ) : (
        <Copy className="size-4" aria-hidden />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy as Markdown"}</span>
    </button>
  );
}

export function DocsToc() {
  const { headings, activeId } = useHeadings();
  return (
    <>
      {headings.length > 1 && (
        <nav
          aria-label="On this page"
          className="mb-6 border-b border-hairline-soft pb-6"
        >
          <p className="mb-3.5 text-sm font-medium text-ink">On this page</p>
          <HeadingLinks headings={headings} activeId={activeId} />
        </nav>
      )}
      <CopyMarkdown />
    </>
  );
}

export function DocsTocMobile() {
  const { headings, activeId } = useHeadings();
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  if (headings.length < 2) return null;
  return (
    <div className="mb-6 rounded-lg border border-hairline-soft xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpenOn(open ? null : pathname)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-ink"
      >
        On this page
        <ChevronDown
          className={`size-4 text-ink-secondary transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      {open && (
        <nav aria-label="On this page" className="px-4 pb-4">
          <HeadingLinks
            headings={headings}
            activeId={activeId}
            onNavigate={() => setOpenOn(null)}
          />
        </nav>
      )}
    </div>
  );
}
