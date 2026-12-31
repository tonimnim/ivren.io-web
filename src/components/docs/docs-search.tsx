"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { Dialog } from "radix-ui";
import { docsNav } from "@/lib/nav";

type Entry = { page: string; heading: string; href: string; text: string };

const PAGES: Entry[] = docsNav.map((p) => ({
  page: p.title,
  heading: "",
  href: p.href,
  text: p.description,
}));

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

/** One page's sections, read from the page it serves. */
async function readPage(page: { title: string; href: string }) {
  const response = await fetch(page.href);
  if (!response.ok) throw new Error(`${page.href}: ${response.status}`);
  const html = new DOMParser().parseFromString(
    await response.text(),
    "text/html",
  );
  const entries: Entry[] = [
    { page: page.title, heading: "", href: page.href, text: "" },
  ];
  html
    .querySelectorAll(
      "[data-docs-content] :is(h2, h3, p, li, tr, pre):not(li :is(p, li))",
    )
    .forEach((node) => {
      const text =
        node.tagName === "TR"
          ? squash(
              Array.from(node.children, (c) => c.textContent ?? "").join(" "),
            )
          : squash(node.textContent ?? "");
      if (/^H[23]$/.test(node.tagName)) {
        entries.push({
          page: page.title,
          heading: text,
          href: node.id ? `${page.href}#${node.id}` : page.href,
          text: "",
        });
      } else {
        entries[entries.length - 1].text += `${text} `;
      }
    });
  return entries;
}

// Kept for the visit, so the pages are read once.
let loaded: Promise<Entry[]> | null = null;
function loadIndex() {
  loaded ??= Promise.all(docsNav.map(readPage))
    .then((pages) => pages.flat())
    .catch((error) => {
      loaded = null;
      throw error;
    });
  return loaded;
}

function find(entries: Entry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return PAGES;
  return entries
    .map((entry) => {
      const title = `${entry.heading || entry.page}`.toLowerCase();
      const all = `${entry.page} ${entry.heading} ${entry.text}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return null;
      const score = words.reduce(
        (sum, w) => sum + (title.startsWith(w) ? 3 : title.includes(w) ? 2 : 0),
        0,
      );
      return { entry, score };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((hit) => hit.entry);
}

/** The words around the first match. */
function snippet(text: string, query: string) {
  const word = query.toLowerCase().split(/\s+/).find(Boolean) ?? "";
  const at = text.toLowerCase().indexOf(word);
  if (at < 60) return text.slice(0, 140);
  const start = text.indexOf(" ", at - 50) + 1;
  return `…${text.slice(start, start + 140)}`;
}

export function DocsSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<Entry[]>(PAGES);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    let current = true;
    // If a page can't be read, search still covers the page titles.
    loadIndex().then(
      (index) => current && setEntries(index),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [open]);

  const results = find(entries, query);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <Dialog.Trigger
        aria-label="Search the docs"
        title="Search (Ctrl K)"
        className="flex size-10 items-center justify-center rounded-md text-ink-secondary transition-colors duration-150 hover:text-ink"
      >
        <Search className="size-[18px]" aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-[12vh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-xl border border-hairline bg-canvas shadow-[0_24px_64px_-16px_rgb(0_0_0/0.8)] outline-none"
        >
          <Dialog.Title className="sr-only">Search the docs</Dialog.Title>
          <Command shouldFilter={false} label="Search the docs">
            <div className="flex items-center gap-3 border-b border-hairline-soft px-4">
              <Search className="size-4 text-ink-label" aria-hidden />
              <Command.Input
                value={query}
                onValueChange={setQuery}
                placeholder="Search the docs"
                className="h-12 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-label sm:text-sm"
              />
              <kbd className="hidden rounded border border-hairline px-1.5 py-0.5 font-mono text-[11px] text-ink-label sm:block">
                Esc
              </kbd>
            </div>
            <Command.List className="max-h-[min(420px,60vh)] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-8 text-center text-sm text-ink-label">
                Nothing matches that.
              </Command.Empty>
              {results.map((entry) => (
                <Command.Item
                  key={entry.href}
                  value={entry.href}
                  onSelect={() => {
                    setOpen(false);
                    setQuery("");
                    router.push(entry.href);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
                >
                  <span className="font-medium text-ink">
                    {entry.heading || entry.page}
                  </span>
                  {entry.heading && (
                    <span className="ml-2 text-ink-label">{entry.page}</span>
                  )}
                  {entry.text && (
                    <span className="mt-0.5 block truncate text-[13px] text-ink-secondary">
                      {snippet(entry.text, query)}
                    </span>
                  )}
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
