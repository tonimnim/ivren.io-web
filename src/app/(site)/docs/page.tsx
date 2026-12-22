import type { Metadata } from "next";
import Link from "next/link";
import { docsNav } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Docs",
  path: "/docs",
  description:
    "Ivren documentation: quick start, importing your interface estate, the console, the CLI reference and its exit-code vocabulary, licensing and activation, security architecture, and FAQ.",
});

const BLURBS: Record<string, string> = {
  "/docs/quick-start": "Install it, create the administrator, and open it.",
  "/docs/importing-your-estate":
    "Export from your current engine and load it into Ivren.",
  "/docs/console": "The screens, and what a finding means.",
  "/docs/cli-reference": "The commands and their exit codes.",
  "/docs/licensing-activation": "Activating online and offline, and what a lapse does.",
  "/docs/security-architecture": "What stays, what crosses, and how it is enforced.",
  "/docs/faq": "Short answers.",
};

export default function DocsIndexPage() {
  return (
    <div>
      <h1>Documentation</h1>
      <p>
        How to install Ivren, bring in your interfaces, and run it.
      </p>
      <ul className="!mt-8 !list-none !space-y-4 !pl-0">
        {docsNav.map((item) => (
          <li
            key={item.href}
            className="border-t border-hairline-soft pt-4 first:border-t-0 first:pt-0"
          >
            <Link
              href={item.href}
              className="text-base font-medium text-ink hover:text-accent"
            >
              {item.title}
            </Link>
            <p className="mt-1 text-sm text-ink-secondary">
              {BLURBS[item.href]}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
