import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Licensing and billing",
  path: "/licensing",
  description:
    "How Ivren licensing works: signed Ed25519 keys verified locally, privacy-preserving machine binding, fully air-gapped activation, and purchase by PO.",
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 py-10 first:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-14">
      <h2 className="display-sm">{title}</h2>
      <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-secondary">
        {children}
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "Can we get a W-9 or supplier forms?",
    a: (
      <>
        Yes. Email {company.email}.
      </>
    ),
  },
  {
    q: "Do licences phone home?",
    a: (
      <>
        Air-gapped machines never contact us. Ivren connects to ivren.io
        only to activate online, to check its licence about once a week, and when you use an AI feature, and it never
        sends messages or patient data. See{" "}
        <a href="/security" className="text-accent hover:text-accent-strong">
          Security
        </a>
        .
      </>
    ),
  },
  {
    q: "Can we add machines mid-term?",
    a: "Yes. Contact us, and we prorate the change.",
  },
  {
    q: "What happens to our data if we don't renew?",
    a: "Nothing. Everything lives on your machines. Deployed routes keep running; changes refuse until a new licence is installed.",
  },
];

export default function LicensingPage() {
  return (
    <>
      <PageHero
        title="Licensing and billing."
        intro="How a licence works, how to buy one, and what happens when it runs out."
      />

      <Section>
        <Block title="The model">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Mapping your interfaces is free and needs no licence.
              The paid plans, Pilot, Network and Enterprise, run the engine
              and are priced per site, per year; see{" "}
              <a href="/pricing" className="text-accent hover:text-accent-strong">
                Pricing
              </a>
              . A licence is a signed key (Ed25519) that Ivren checks on your
              machine. It doesn&rsquo;t have to be online.
            </li>
            <li>
              Each machine you activate counts as one of your plan&rsquo;s
              machines. It is recognised by a hash of a few ordinary machine
              signals. We never learn its hostname or MAC address.
            </li>
            <li>
              You can activate with no connection. Ivren writes a request as
              plain text, safe to print or carry on USB. Bring it to{" "}
              <a href="/activate" className="text-accent hover:text-accent-strong">
                ivren.io/activate
              </a>{" "}
              on any connected computer, or send it to us, and load the signed
              licence. An email client that wraps the lines won&rsquo;t break it.
            </li>
            <li>
              Air-gapped machines never contact us. Ivren connects to
              ivren.io only to activate online, to check its licence about once a week, and when you use an AI feature,
              and it never sends messages or patient data. A lapse never
              stops patient traffic: deployed routes keep running, and
              changes refuse until a new licence is installed. An expired or
              unlicensed install never locks the user out of{" "}
              <code>activate</code>, <code>help</code>, or uninstall.
            </li>
          </ul>
        </Block>

        <Block title="Buying by purchase order">
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              Send your organisation, plan and number of sites to{" "}
              <a
                href={`mailto:${company.email}`}
                className="text-accent hover:text-accent-strong"
              >
                {company.email}
              </a>
              , or call {company.phone}. We accept purchase orders. Quotes
              within one business day.
            </li>
            <li>
              We send an invoice. Once it is paid, your licence key is emailed
              within one business day.
            </li>
            <li>
              Keys are dated. We email a reminder 30 days before yours ends, and
              renewing gives you a new one.
            </li>
          </ol>
        </Block>

        <Block title="Support">
          <p>
            For machines, invoices or a new key, write to{" "}
            <a
              href={`mailto:${company.email}`}
              className="text-accent hover:text-accent-strong"
            >
              {company.email}
            </a>
            . A person fixes it within a business day.
          </p>
        </Block>

        <Block title="Questions from procurement">
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <p className="font-medium text-ink">{f.q}</p>
                <p className="mt-1.5">{f.a}</p>
              </div>
            ))}
          </div>
        </Block>
      </Section>
    </>
  );
}
