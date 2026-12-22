import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Brand & press",
  path: "/brand",
  description:
    "Ivren logo files, colour palette, and a company description you can quote.",
});

const SWATCHES = [
  { name: "Black", value: "#000000" },
  { name: "Surface", value: "#0f0f0f" },
  { name: "Ink", value: "#f5f5f5" },
  { name: "Gray", value: "#a3a3a3" },
  { name: "Blue", value: "#386cf4" },
  { name: "Blue, as text", value: "#7aa5ff" },
];

export default function BrandPage() {
  return (
    <>
      <PageHero
        title="Logo, colours, words."
      />

      <Section>
        <h2 className="display-sm">Logo</h2>
        <div className="mt-6 flex flex-wrap gap-6">
          <div className="w-48 rounded-lg border border-hairline p-6 text-center">
            <Image
              src="/logo.png"
              alt="Ivren mark"
              width={64}
              height={64}
              className="mx-auto"
            />
            <a
              href="/logo.png"
              download
              className="mt-4 block text-sm text-accent hover:text-accent-strong"
            >
              logo.png
            </a>
          </div>
          <div className="w-48 rounded-lg border border-hairline p-6 text-center">
            <Image
              src="/logo-white.png"
              alt="Ivren mark in white"
              width={64}
              height={64}
              className="mx-auto"
            />
            <a
              href="/logo-white.png"
              download
              className="mt-4 block text-sm text-accent hover:text-accent-strong"
            >
              logo-white.png
            </a>
          </div>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-secondary">
          Use the blue mark or the white one, on black or a plain dark
          background; the blue one also works on white. Don&rsquo;t recolour
          it, stretch it or add effects. Leave space around it of at least
          half its height. If you need an SVG, ask us for one.
        </p>
      </Section>

      <Section>
        <h2 className="display-sm">Colours</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SWATCHES.map((s) => (
            <div key={s.name}>
              <div
                className="h-16 w-full rounded-md border border-hairline"
                style={{ backgroundColor: s.value }}
              />
              <p className="mt-2 text-sm font-medium text-ink">{s.name}</p>
              <p className="font-mono text-xs text-ink-label">{s.value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="display-sm">A description you can quote</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Ivren is a healthcare interface engine. It carries the messages
          behind orders, admissions, results and charges between hospital
          systems, keeps a record of what it carried, and tests a change on
          recorded traffic before it goes live. It runs on the
          hospital&rsquo;s own machine. Ivren is a product of 42degrees.
        </p>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Press and analyst enquiries, including requests for additional
          assets or an interview:{" "}
          <a
            href={`mailto:${company.email}`}
            className="text-accent hover:text-accent-strong"
          >
            {company.email}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
