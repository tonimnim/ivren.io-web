import type { ReactNode } from "react";
import { DocsFooter } from "@/components/docs/docs-footer";
import { DocsHeader } from "@/components/docs/docs-header";
import { DocsNavList } from "@/components/docs/docs-nav";
import { DocsPageHead, DocsPager } from "@/components/docs/docs-page";
import { DocsToc, DocsTocMobile } from "@/components/docs/docs-toc";

/**
 * The docs have their own frame: a header with search, the grouped pages on
 * the left, the page, and what is on it on the right. None of the marketing
 * site's header, sign-up band or footer.
 */
export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <DocsHeader />

      <div className="mx-auto grid w-full max-w-[1312px] flex-1 lg:grid-cols-[296px_minmax(0,1fr)] xl:grid-cols-[296px_minmax(0,1fr)_280px]">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] overflow-y-auto py-4 pr-4 pl-2 [scrollbar-width:thin] lg:block">
          <DocsNavList />
        </aside>

        <main id="main" className="min-w-0 px-6 pt-6 pb-12 lg:px-8 xl:px-10">
          <div className="mx-auto max-w-[672px]">
            <DocsPageHead />
            <DocsTocMobile />
            <article data-docs-content className="prose-docs">
              {children}
            </article>
            <DocsPager />
          </div>
        </main>

        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] overflow-y-auto px-4 pt-6 pb-8 [scrollbar-width:thin] xl:block">
          <DocsToc />
        </aside>
      </div>

      <DocsFooter />
    </div>
  );
}
