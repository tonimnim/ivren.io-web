import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  path: "/security",
  description:
    "What stays on your machine, what ivren.io holds, what may reach Orion, and what we do not claim.",
});

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 py-10 first:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-14">
      <h2 className="display-sm">
        {title}
      </h2>
      <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-secondary">
        {children}
      </div>
    </div>
  );
}

export default function SecurityPage() {
  return (
    <>
      <PageHero
        title="Read this before you say yes."
        intro={
          <>
            For the person who signs off on what touches the network.{" "}
            <strong>What stays, what crosses, and what we don&rsquo;t claim.</strong>
          </>
        }
      />

      <Section>
        <Block title="What stays on your machine">
          <p>
            Ivren reads your interface configuration and your
            messages in one process, on your computer. Nothing is uploaded and
            there is no telemetry.
          </p>
          <p>
            It connects to ivren.io only to activate online, to check its licence about once a week, and when you use an AI feature, and it never sends us messages or patient data. An
            air-gapped machine never contacts us.
          </p>
          <p>
            Passwords inside an imported export are removed at import and
            listed, so you can change them. The console never shows them.
          </p>
          <p>
            Message content lives in one place, the message archive, on your
            disk. Keeping that archive in your own S3-compatible storage, under
            your own encryption keys, is built.
          </p>
        </Block>

        <Block title="What ivren.io holds">
          <p>
            Your organisation, its users and their roles, machines, licences,
            billing, and metadata about runs. That is the whole list.
          </p>
          <p>
            If you use the hosted console, your configuration travels with the
            request, is used to work out the answer, and is not kept.
            Credentials are removed before an export leaves your network.
            Message content never crosses; field positions do. There is nowhere
            on our side to store your estate, and nothing that accepts a
            patient record.
          </p>
        </Block>

        <Block title="What may reach Orion">
          <p>
            Orion is Ivren&rsquo;s assistant. It comes with every paid plan, on
            a machine activated online, and answers only when someone asks.
            Ivren provides the model, so there is no key to bring and no
            provider to choose.
          </p>
          <p>
            <strong className="font-semibold text-ink">May cross:</strong> run
            metadata, counts, field paths like{" "}
            <code className="font-mono text-sm">PID-11</code>, tokenised
            values and verdicts.
          </p>
          <p>
            <strong className="font-semibold text-ink">Never crosses:</strong>{" "}
            message content, whole or in part, untokenised values, and
            free-text clinical fields.
          </p>
          <p>
            Two separate gates enforce this, one on your machine and one on
            ours. If either can&rsquo;t decide, the answer is no. A refusal
            never repeats the value it refused. Our tests plant marked values
            and check that none of them gets out.
          </p>
        </Block>

        <Block title="How the engine protects itself">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Every listener names the senders it accepts. One that listens
              off the machine with no list, or in the clear without saying so,
              won&rsquo;t start.
            </li>
            <li>
              Every sensitive view and change goes into a hash-chained audit
              log, and tampering shows. Roles are enforced on the server.
            </li>
            <li>
              Missing evidence is never a PASS, and replay refuses a target
              marked production.
            </li>
            <li>
              Licences, gate decisions and releases are signed with separate
              keys. A signature for one can&rsquo;t pass as another.
            </li>
            <li>
              The audit trail can go to your SIEM as IHE ATNA or JSON, over
              syslog inside TLS (built, not yet run against a SIEM product).
            </li>
          </ul>
        </Block>

        <Block title="What we don’t claim">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Ivren is not a medical device. It makes no clinical decisions.
            </li>
            <li>
              Ivren is designed for HIPAA-regulated environments. It is not
              &ldquo;HIPAA certified&rdquo;, because no such certification
              exists.
            </li>
          </ul>
        </Block>
      </Section>
    </>
  );
}
