import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How licensing & billing works",
  path: "/licensing",
  description:
    "How Ivren licensing works: signed Ed25519 keys verified locally, privacy-preserving machine binding, fully air-gapped activation, and purchase by PO.",
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-hairline py-12 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-medium tracking-tight text-ink">{title}</h2>
      <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-ink-secondary">
        {children}
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "Can we get a W-9 / supplier forms?",
    a: (
      <>
        Yes — email {company.email}.
      </>
    ),
  },
  {
    q: "Do licenses phone home?",
    a: (
      <>
        Air-gapped machines never contact us. Ivren connects to ivren.io
        only when you activate online or use an AI feature, and it never
        sends messages or patient data — see{" "}
        <a href="/security" className="text-accent hover:text-accent-strong">
          Security
        </a>
        .
      </>
    ),
  },
  {
    q: "Can we add machines mid-term?",
    a: "Contact us; changes are prorated.",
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
        eyebrow="How licensing & billing works"
        title="Everything here is the real, built system."
        intro="Where the purchase pipeline isn’t live yet, this page says “contact us” rather than pretending."
      />

      <Section>
        <Block title="The model">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Free to map and analyse the whole estate, with no license.
              Paid plans — Pilot, Network and Enterprise — run the engine
              and are priced per site, per year; see{" "}
              <a href="/pricing" className="text-accent hover:text-accent-strong">
                Pricing
              </a>
              . A license is a signed key (Ed25519), verified locally by the
              product; nothing about licensing requires it to be online.
            </li>
            <li>
              Each activated machine is one of your plan&rsquo;s licensed
              machines, bound by a privacy-preserving fingerprint — a hash of a few ordinary
              machine signals. The license server never learns hostnames or
              MAC addresses.
            </li>
            <li>
              Activation also works fully offline: the product writes an
              activation request (armored text, safe to print or carry on
              USB); bring it to{" "}
              <a href="/activate" className="text-accent hover:text-accent-strong">
                ivren.io/activate
              </a>{" "}
              from any connected machine or send it to us, and load the signed
              license back. Line-wrapping by email clients cannot break it.
            </li>
            <li>
              Air-gapped machines never contact us. Ivren connects to
              ivren.io only when you activate online or use an AI feature,
              and it never sends messages or patient data. A lapse never
              stops patient traffic: deployed routes keep running, and
              changes refuse until a new licence is installed. An expired or
              unlicensed install never locks the user out of{" "}
              <code>activate</code>, <code>help</code>, or uninstall.
            </li>
          </ul>
          <p className="border-t border-hairline-soft pt-4 font-mono text-sm text-ink">
            &ldquo;Locking a hospital out of the command that fixes the lock
            is the one failure this gate must not have.&rdquo;
          </p>
        </Block>

        <Block title="The purchase path — hospitals buy by PO">
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              Request a quote — organization, contact, plan and number of
              sites — to{" "}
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
              Invoice → on payment, the license key is issued and emailed
              within one business day.
            </li>
            <li>
              Renewals: keys are dated; renewal issues a fresh key, with a
              reminder email 30 days out.
            </li>
          </ol>
        </Block>

        <Block title="Support, not a portal maze">
          <p>
            License questions — machines, invoices, key rotation — go to{" "}
            <a
              href={`mailto:${company.email}`}
              className="text-accent hover:text-accent-strong"
            >
              {company.email}
            </a>
            , and a human fixes it within a business day.
          </p>
        </Block>

        <Block title="FAQ for procurement">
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
