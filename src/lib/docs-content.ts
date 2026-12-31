import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "src", "content", "docs");

/** The docs pages written as Markdown, by slug. The rest are their own page. */
export function docsSlugs(): string[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.slice(0, -3));
}

export function docsSource(slug: string): string {
  return readFileSync(path.join(DIR, `${slug}.md`), "utf8");
}
