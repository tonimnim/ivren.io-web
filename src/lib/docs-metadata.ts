import type { Metadata } from "next";
import { docsNav } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

/** A docs page's title, description and canonical, from its nav entry. */
export function docsMetadata(href: string): Metadata {
  const page = docsNav.find((p) => p.href === href);
  if (!page) throw new Error(`no docs page at ${href}`);
  return pageMetadata({
    title: page.title,
    description: `Ivren docs. ${page.description}`,
    path: href,
  });
}
