import type { Metadata } from "next";
import { DocsMarkdown } from "@/components/docs/docs-markdown";
import { docsSlugs, docsSource } from "@/lib/docs-content";
import { docsMetadata } from "@/lib/docs-metadata";

// Every page is written at build; anything else is a 404.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return docsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return docsMetadata(`/docs/${(await params).slug}`);
}

export default async function DocsContentPage({ params }: Props) {
  return <DocsMarkdown source={docsSource((await params).slug)} />;
}
