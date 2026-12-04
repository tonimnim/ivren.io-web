import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  path: "/security",
  description:
    "How Ivren draws its data boundary: nothing is uploaded, there is no telemetry, air-gapped machines never contact us, credentials in imported exports are stripped, and Orion is gated so raw message content never leaves the machine.",
});

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-hairline py-12 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-medium tracking-tight text-ink">
        {title}
      </h2>
      <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-ink-secondary">
        {children}
      </div>
    </div>
  );
}

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Claims a reviewer can verify, not adjectives."
        intro="Written for the person who has to sign off on this before it touches your network."
      />

      <Section>
        <Block title="The data boundary">
          <p>
            Ivren reads interface configuration and message structure on the
            customer&rsquo;s machine. Nothing is uploaded and there is no
            telemetry. Air-gapped machines never contact us; Ivren connects
            to ivren.io only when you activate online or use an AI feature,
            and it never sends messages or patient data. The console states it
            plainly: &ldquo;Nothing is uploaded. The files are read in this
            process, on this machine.&rdquo;
          </p>
          <p>
            Passwords found inside imported engine exports are stripped at
            import and reported for rotation — they never render in the UI.
          </p>
          <p>
            The message archive, when the engine runs interfaces, is the
            only component holding raw message content. It lives on the
            customer&rsquo;s disk. Customer-managed storage with
            customer-held encryption keys (S3-compatible, envelope
            encryption) is built for it.
          </p>
        </Block>

        <Block title="What the hosted console holds">
          <p>
            Your estate configuration is processed, never stored: it travels
            in your request, is used to compute the answer, and does not
            exist on our servers afterward. Interface credentials are
            stripped before an export ever leaves your network, and message
            content never crosses at all &mdash; only field positions do. Our
            hosted console has no storage that could hold your estate, and no
            endpoint that could receive a patient record.
          </p>
          <p>
            What the hosted side does hold is the commercial relationship:
            your organisation, its users and their roles, machines, licensing
            and billing, and metadata about runs. That is the whole list.
          </p>
        </Block>

        <Block title="The AI boundary">
          <p>
            Orion, Ivren&rsquo;s assistant, comes ready to use with every
            paid plan, on a machine activated online. Ivren provides the model, so there is no key to bring
            and no provider to choose. It answers only when someone asks it.
          </p>
          <p>
            What may cross to a model: run metadata, counts, field paths
            (like <code className="font-mono text-sm">PID-11</code>),
            tokenised values, verdicts. What may never cross: raw or partial
            message content, untokenised values, free-text clinical fields.
          </p>
          <p>
            Enforced by two independent gates — one before bytes leave the
            machine, one on the service side — both fail closed. Refusals
            never echo the refused value. The test suite includes canary
            tests that plant marker values and assert they can never reach
            an output.
          </p>
        </Block>

        <Block title="Operational security posture">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Deployment gate: missing evidence can never become PASS;
              production-class replay targets are structurally refused.
            </li>
            <li>
              Signed artifacts: licenses, gate decisions, and releases are
              signed with domain-separated keys — a signature for one
              purpose can never verify as another.
            </li>
            <li>
              Hash-chained, append-only audit logging with tamper
              detection, behind server-side role-based access control —
              every sensitive view and change recorded.
            </li>
            <li>
              Every listener names the senders it accepts. One listening off
              the machine with no list, or in the clear without declaring it,
              refuses to start.
            </li>
            <li>
              The audit trail can go to your SIEM as IHE ATNA or JSON over
              syslog inside TLS (built; not yet run against a SIEM product).
            </li>
          </ul>
          <p className="border-t border-hairline-soft pt-4 font-mono text-sm text-ink">
            &ldquo;We do not claim what we cannot prove.&rdquo;
          </p>
        </Block>

        <Block title="What we don't claim">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Ivren is not a medical device; it makes no clinical
              decisions.
            </li>
            <li>
              We say Ivren is designed for HIPAA-regulated environments,
              with the specifics above that let a reviewer verify the
              design — never &ldquo;HIPAA certified,&rdquo; because no such
              certification exists.
            </li>
          </ul>
        </Block>
      </Section>
    </>
  );
}
