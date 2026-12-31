import type { Metadata } from "next";
import Link from "next/link";
import { docsMetadata } from "@/lib/docs-metadata";

export const metadata: Metadata = docsMetadata("/docs/security-architecture");

export default function SecurityArchitecturePage() {
  return (
    <div>
      <h1>Security architecture</h1>
      <p>
        This page covers the same material as{" "}
        <a href="/security">the Security page</a>, at reviewer depth.
      </p>

      <h2 id="data-boundary">The data boundary</h2>
      <p>
        Ivren reads interface configuration and message structure on the
        customer&rsquo;s machine. There is no telemetry. Air-gapped machines never contact us; Ivren connects to ivren.io only to activate online, to check its licence about once a week, and when you use an AI feature, and it never sends messages or patient data. Passwords found inside imported exports are stripped at
        import and reported for rotation — they never render in the UI.
        When the engine runs interfaces, message content stays on the
        customer&rsquo;s disk, encrypted: in the queues and dead letters until
        it is settled, and in the message archive for 90 days or 4 GB.
      </p>

      <h2 id="ai-boundary">The AI boundary</h2>
      <p>
        Orion, Ivren&rsquo;s assistant, comes ready to use with every paid
        plan, on a machine activated online: Ivren provides the model, so there is no key to bring and no
        provider to choose. What may cross to a model: the
        question and the conversation, run metadata, counts, field paths,
        tokenised values, verdicts, and route settings for people who manage
        routes. What may
        never cross: raw or partial message content, untokenised values,
        free-text clinical fields — enforced by two independent gates that
        both fail closed.
      </p>

      <h2 id="signing">Signing</h2>
      <p>
        Licenses, gate decisions, and releases are signed with
        domain-separated keys: a signature issued for one purpose can never
        verify as another.
      </p>

      <h2 id="audit">Audit</h2>
      <p>
        Hash-chained, append-only audit logging with tamper detection,
        behind eight closed roles enforced server-side: owner, admin,
        engineer, operator, auditor, revenue for the revenue cycle, safety
        for the clinical safety officer, who alone approves a safety file,
        and registrar for health information management. Every sensitive
        view and change is recorded. The end of the chain can be signed by an
        outside time-stamp authority, and copies locked in a bucket nobody can
        alter: see{" "}
        <Link href="/docs/audit-and-receipts#keep-proof-elsewhere">
          Keep proof elsewhere
        </Link>
        .
      </p>
    </div>
  );
}
