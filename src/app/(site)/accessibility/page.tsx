import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility statement",
  path: "/accessibility",
  description:
    "What ivren.io targets for accessibility (WCAG 2.2 AA), how motion is handled, and how to report an issue.",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        title="It should work for everyone."
      />
      <Section>
        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-ink-secondary">
          <p>
            This site targets WCAG 2.2 Level AA: visible focus rings on
            every interactive element, text and status colors checked for
            contrast on their backgrounds, keyboard operability throughout,
            and alt text on every screenshot. The message demo and the
            terminal don&rsquo;t animate if your system asks for less motion.
          </p>
          <p>
            Every page is built to render sensibly with JavaScript
            disabled, since hospital security workstations sometimes run
            that way.
          </p>
          <p>
            We don&rsquo;t know of any gaps. If you find one, tell us:{" "}
            <a
              href={`mailto:${company.email}`}
              className="text-accent hover:text-accent-strong"
            >
              {company.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
