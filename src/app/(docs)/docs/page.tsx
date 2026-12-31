import type { Metadata } from "next";
import Link from "next/link";
import { DocsDiagram } from "@/components/docs/docs-diagram";
import { docsGroups } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Docs",
  path: "/docs",
  description:
    "Ivren documentation: connecting systems, building routes and maps, testing a change before it goes live, running the engine, claims, documents and registries, security, and the CLI.",
});

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function DocsIndexPage() {
  return (
    <div>
      <h1>Ivren docs</h1>
      <ol>
        <li>
          <Link href="/docs/quick-start">Install Ivren</Link> on a Windows
          computer, or <Link href="/docs/linux-server">on a Linux server</Link>
          , and create the administrator account.
        </li>
        <li>
          <Link href="/docs/importing-your-estate">Import the export</Link>{" "}
          your current engine produces, or choose{" "}
          <strong>Explore with sample data</strong>.
        </li>
        <li>
          Open <Link href="/docs/console">the console</Link> to see every
          interface, what it carries and where it goes.
        </li>
        <li>
          Build <Link href="/docs/your-first-route">your first route</Link>{" "}
          and send a test message through it.
        </li>
      </ol>
      <p>
        Mapping needs no licence. To run the engine,{" "}
        <Link href="/docs/licensing-activation">activate the machine</Link>.
      </p>

      <DocsDiagram />

      <h2 id="index">Documentation index</h2>
      {docsGroups.map((group) => (
        <section key={group.title}>
          <h3 id={slug(group.title)}>{group.title}</h3>
          <ul>
            {group.pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>{page.title}</Link>
                <br />
                {page.description}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
