"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Logo } from "@/components/logo";
import { DocsNavList } from "@/components/docs/docs-nav";
import { DocsSearch } from "@/components/docs/docs-search";

export function DocsHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline-soft bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1312px] items-center gap-2 px-4 lg:px-5">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            aria-label="Open docs menu"
            className="-ml-2 flex size-10 items-center justify-center rounded-md text-ink-secondary hover:text-ink lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed inset-y-0 left-0 z-50 flex w-[288px] max-w-[85vw] flex-col border-r border-hairline-soft bg-canvas outline-none"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline-soft pr-2 pl-5">
                <Dialog.Title className="text-sm font-medium text-ink">
                  Docs
                </Dialog.Title>
                <Dialog.Close
                  aria-label="Close docs menu"
                  className="flex size-10 items-center justify-center rounded-md text-ink-secondary hover:text-ink"
                >
                  <X className="size-5" aria-hidden />
                </Dialog.Close>
              </div>
              <div className="flex-1 overflow-y-auto px-3 py-4">
                <DocsNavList onNavigate={() => setOpen(false)} />
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        <Logo />
        <Link
          href="/docs"
          className="ml-1.5 text-[15px] text-ink-secondary transition-colors duration-150 hover:text-ink"
        >
          Docs
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/download"
            className="px-2 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            Download
          </Link>
          <DocsSearch />
        </div>
      </div>
    </header>
  );
}
