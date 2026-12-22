import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { company, offices } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Company",
  path: "/company",
  description:
    "Ivren builds a healthcare interface engine for hospital IT and integration teams. A product of 42degrees, based in Texas.",
});

export default function CompanyPage() {
  return (
    <>
      <PageHero
        title="We build the part nobody sees."
        intro={
          <>
            Ivren makes <strong>the interface engine for hospitals.</strong>{" "}
            It is a product of {company.parent}, based in {company.location}.
          </>
        }
      />

      <Section>
        <div className="lead max-w-[60ch] space-y-6">
          <p>
            Orders, admissions, results and charges move through a hospital as
            messages, all day and all night.{" "}
            <strong>Small teams keep them moving,</strong> with tools that move
            a message and then forget it.
          </p>
          <p>
            So a field changes and three systems break. A feed goes quiet and
            nobody notices until someone asks where their results went. An old
            engine stays for years because no one can show that leaving it is
            safe. The person who built channel 47 has left, and so has the
            reason it works.
          </p>
          <p>
            We built an engine that <strong>remembers what it carried</strong>{" "}
            and <strong>shows what a change would break.</strong> It runs on
            the hospital&rsquo;s own machine, because patient data has no
            business on ours. We started there.
          </p>
          <p>
            If this site says something the product can&rsquo;t do, tell us.
            We&rsquo;ll fix it.
          </p>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="display-sm">Offices</h2>
        </div>

        {/*
          Row layout rather than a card grid: reads as intentional with a
          single location and stays readable as more are added.
        */}
        <ul className="mt-10 border-t border-hairline">
          {offices.map((o) => (
            <li
              key={`${o.city}-${o.country}`}
              className="grid gap-4 border-b border-hairline-soft py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] md:items-start md:gap-10"
            >
              <div className="min-w-0">
                <h3 className="text-lg font-medium text-ink">{o.city}</h3>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  {o.country}
                </p>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink">
                  {o.role}
                </span>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-secondary">
                  {o.detail}
                </p>
                {o.address && (
                  <p className="mt-2 font-mono text-xs text-ink-label">
                    {o.address}
                  </p>
                )}
              </div>

              <p className="font-mono text-xs whitespace-nowrap text-ink-label md:text-right">
                {o.timezone}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="display-sm">Contact</h2>
        <dl className="mt-5 max-w-md space-y-4 text-sm">
          <div className="flex justify-between gap-6 border-t border-hairline-soft pt-4">
            <dt className="text-ink-label">Email</dt>
            <dd>
              <a
                href={`mailto:${company.email}`}
                className="font-mono text-accent hover:text-accent-strong"
              >
                {company.email}
              </a>
            </dd>
          </div>
          <div className="flex justify-between gap-6 border-t border-hairline-soft pt-4">
            <dt className="text-ink-label">Phone</dt>
            <dd>
              <a
                href={company.phoneHref}
                className="font-mono text-ink hover:text-accent"
              >
                {company.phone}
              </a>
            </dd>
          </div>
          <div className="flex justify-between gap-6 border-t border-hairline-soft pt-4">
            <dt className="text-ink-label">Location</dt>
            <dd className="text-ink">{company.location}</dd>
          </div>
          <div className="flex justify-between gap-6 border-t border-hairline-soft pt-4">
            <dt className="text-ink-label">Security reports</dt>
            <dd>
              <a
                href={`mailto:${company.securityEmail}`}
                className="font-mono text-accent hover:text-accent-strong"
              >
                {company.securityEmail}
              </a>
            </dd>
          </div>
        </dl>
      </Section>
    </>
  );
}
