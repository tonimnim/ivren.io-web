import type { Metadata } from "next";
import Link from "next/link";
import { docsMetadata } from "@/lib/docs-metadata";

export const metadata: Metadata = docsMetadata("/docs/console");

const SCREENS: {
  title: string;
  screens: [names: string, purpose: string, slug?: string][];
}[] = [
  {
    title: "Estate",
    screens: [
      ["Overview", "What is running now, and where you import.", "importing-your-estate"],
      ["Interfaces, Fleet and Terminology", "What you have, across sites, and whether its codes are current.", "estate-tools"],
      ["Migration", "What carries over from the engine you run today.", "moving-from-another-engine"],
      ["History and Drift", "What changed, and whether what runs was approved.", "history-and-drift"],
      ["Map and Assisted mapping", "The maps your routes run, their code tables, and new maps drafted from samples.", "maps"],
      ["Packs", "The packs this build carries."],
    ],
  },
  {
    title: "Operations",
    screens: [
      ["Messages", "Every message the engine archived.", "messages"],
      ["Documents", "Clinical documents, and whether they arrived.", "documents"],
      ["Queues and Dead letters", "What is waiting, and what was set aside.", "queues-and-dead-letters"],
      ["Alerts", "What needs somebody now.", "alerts"],
      ["Downtime", "Holding a destination during maintenance.", "planned-downtime"],
      ["AI services", "Vendors' models that routes send to.", "ai-services"],
      ["Routes", "The interfaces this engine runs.", "routes"],
      ["Targets", "The machines Ivren may deliver to.", "approved-targets"],
      ["Engine", "Start, stop and production delivery.", "engine"],
      ["Console", "Ivren's commands and a shell, in tabs."],
    ],
  },
  {
    title: "Assurance",
    screens: [
      ["Imaging", "Studies, from order to safekeeping.", "imaging"],
      ["Shadow run", "A new route beside production.", "shadow-and-cutover"],
      ["FHIR facade", "A test API in the shape of your estate.", "fhir-facade"],
    ],
  },
  {
    title: "Money",
    screens: [
      ["Reconciliation, Claims and Value", "Missing charges, claims and the monthly statement.", "claims-and-charges"],
    ],
  },
  {
    title: "Compliance",
    screens: [
      ["Audit and Receipts", "Who did what, and what was delivered.", "audit-and-receipts"],
      ["Evidence", "Hazard logs and safety checklists.", "safety-files"],
      ["Encryption", "Which feeds carry data in the clear.", "tls-and-certificates"],
      ["Consent and Patient identity", "Directives, and where systems disagree.", "consent-and-identity"],
      ["Submissions", "Reports to state registries.", "immunization-registries"],
      ["Health exchange and HIE documents", "Exchanges and national platforms.", "health-information-exchange"],
      ["Retention", "How long records may be kept.", "retention"],
      ["Identity and Access", "Roles, and the people who hold them.", "accounts-and-sign-in"],
    ],
  },
  {
    title: "System",
    screens: [
      ["Settings", "Your account, sign-in, licence, credentials, Orion, SIEM, storage and appearance."],
    ],
  },
];

export default function ConsolePage() {
  return (
    <div>
      <h1>The console</h1>
      <p>
        Ivren serves a local web console from the binary itself, bound to{" "}
        <code>127.0.0.1</code> only. It never binds a public interface.
        It reaches the network for what you set up: online activation and the licence check,
        Orion, sign-in through your own identity provider, the targets your
        routes use, and the alert destinations, SIEM and OpenTelemetry
        collector you name, and the time-stamp authority and bucket that hold
        proof of the audit trail.
      </p>

      <h2 id="screens">Screens</h2>
      <p>
        Each person sees the screens their role can open. The links go to the
        page about each one.
      </p>
      {SCREENS.map((group) => (
        <section key={group.title}>
          <h3 id={group.title.toLowerCase()}>{group.title}</h3>
          <div>
            <table>
              <tbody>
                {group.screens.map(([names, purpose, slug]) => (
                  <tr key={names}>
                    <td>
                      {slug ? <Link href={`/docs/${slug}`}>{names}</Link> : names}
                    </td>
                    <td>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <p>
        <Link href="/docs/orion">Orion</Link>, Ivren&rsquo;s assistant, opens beside
        every screen.
      </p>

      <h2 id="findings">Findings, not errors</h2>
      <p>
        When Ivren can&rsquo;t fully process something — a malformed export,
        a truncated file — it surfaces a located finding rather than
        failing silently or aborting the whole import. A finding tells you
        exactly what and where; the rest of the import proceeds.
      </p>

      <h2 id="shortcuts">Shortcuts</h2>
      <p>
        <strong>Ctrl+K</strong> or <strong>/</strong> searches screens and
        actions. <strong>Ctrl+I</strong> opens Orion.
      </p>

      <h2 id="terminal">The Console screen</h2>
      <p>
        The <strong>ivren</strong> tab runs Ivren&rsquo;s own commands, as far
        as your role allows, and asks for a fresh authenticator code before
        one that changes something. Owners and administrators can also open
        real shells, up to eight at once, with a fresh code. Signing out ends
        them. Ivren records who opened a shell and when, not what was typed.
      </p>

      <h2 id="credentials">Credential stripping</h2>
      <p>
        Passwords found inside imported engine exports are stripped at
        import time and reported so they can be rotated. They never render
        in the console.
      </p>

      <h2 id="sample-data">Explore with sample data</h2>
      <p>
        A one-click option loads bundled synthetic sample interfaces, so the
        whole product can be seen without supplying a file of your own.
      </p>
    </div>
  );
}
