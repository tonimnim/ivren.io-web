import type { Metadata } from "next";
import Link from "next/link";
import { docsMetadata } from "@/lib/docs-metadata";

export const metadata: Metadata = docsMetadata("/docs/cli-reference");

// The groups and verbs of `ivren help`, in its order.
const GROUPS: { title: string; verbs: [string, string][] }[] = [
  {
    title: "Start",
    verbs: [
      ["ui", "Open the console."],
      ["activate", "Licence this machine, offline."],
      ["version", "Print the version."],
      ["docs", "Where the documentation is."],
      ["install / uninstall", "Add Ivren to your PATH, or remove it."],
    ],
  },
  {
    title: "Engine and routes",
    verbs: [
      ["engine", "Run, start, stop and inspect the engine."],
      ["plan", "Preview a route change."],
      ["routes", "Name who may send; move routes to production."],
      ["change", "Propose, review and approve a change."],
      ["contract", "Pin a data contract."],
      ["consent", "Consent rules and registry."],
      ["table", "Map tables: import, export, coverage."],
      ["program inspect", "What a program module imports and declares."],
      ["mandated monthly", "State registry submissions."],
    ],
  },
  {
    title: "Test and compare",
    verbs: [
      ["run", "Compare two output sets: PASS or FAIL."],
      ["gate", "Decide whether a change may deploy."],
      ["replay", "Replay a corpus against approved targets, or re-run a recording through a route."],
      ["shadow", "Diff a proposed route against the incumbent's recorded output."],
      ["probe", "Dry-run a connector."],
      ["corpus", "Message corpora: ingest and list."],
      ["journey generate", "Synthetic patient journeys."],
      ["kit", "Vendor self-test kit."],
    ],
  },
  {
    title: "Messages and formats",
    verbs: [
      ["parse", "Print a message's field tree."],
      ["cda inspect", "Read a CDA document."],
      ["versions", "Embedded HL7 versions."],
      ["transports", "What this build can carry."],
      ["formats", "What this build reads and writes."],
      ["auth", "Supported authentication."],
    ],
  },
  {
    title: "Estate",
    verbs: [
      ["import", "Turn an engine export into an estate."],
      ["migrate draft", "Draft routes from an estate, never deployed."],
      ["spec", "Write an interface specification."],
      ["posture", "Estate posture."],
      ["certificates", "Certificate expiry."],
      ["wire", "What the wire carried, and what it meant."],
      ["capacity plan", "Size storage."],
      ["terminology", "Whether the codes in use are still current."],
      ["reconcile", "Charges sent against charges billed."],
      ["report value", "Monthly value statement."],
    ],
  },
  {
    title: "Imaging",
    verbs: [
      ["imaging", "Imaging workflow assurance."],
      ["dicom echo / worklist", "Check an imaging node."],
    ],
  },
  {
    title: "Audit and evidence",
    verbs: [
      ["audit verify / search", "The access audit."],
      ["receipts verify", "Delivery receipts."],
      ["evidence-pack", "Safety files: generate, verify, render."],
      ["archive", "Governed S3 archive."],
      ["retention", "Retention policy."],
      ["continuity", "Continuity export."],
      ["backup", "Back up the installation: key, create, verify."],
      ["restore", "Restore a backup, here or on a new machine."],
      ["export open", "Open a sealed message export with its key."],
    ],
  },
  {
    title: "Packs, secrets, accounts",
    verbs: [
      ["packs", "Packs this build carries."],
      ["registry", "Pull, install and activate signed packs."],
      ["credential", "The credential store."],
      ["account", "Local accounts."],
    ],
  },
  {
    title: "Orion",
    verbs: [
      ["ask", "Ask about the estate."],
      ["explain", "Explain one interface."],
      ["orion", "Grants and MCP."],
    ],
  },
];

const EXIT_CODES = [
  { code: "0", meaning: "PASS" },
  { code: "1", meaning: "FAIL" },
  { code: "2", meaning: "Could not complete" },
  { code: "3", meaning: "INDETERMINATE" },
  { code: "4", meaning: "REFUSED" },
];

export default function CliReferencePage() {
  return (
    <div>
      <h1>CLI reference</h1>
      <p>
        The commands, by what they are for. <code>ivren help</code> prints
        the full list. Run <code>ivren help &lt;command&gt;</code> for its flags, and{" "}
        <code>ivren help network</code> for exactly what leaves the machine.
      </p>
      <p>
        Commands that work with the engine need its folder, given as{" "}
        <code>-state</code>. See{" "}
        <Link href="/docs/engine#commands-and-the-state-folder">
          Commands and the state folder
        </Link>
        .
      </p>

      {GROUPS.map((group) => (
        <section key={group.title}>
          <h2 id={group.title.toLowerCase().replace(/[^a-z]+/g, "-")}>
            {group.title}
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-[480px]">
              <tbody>
                {group.verbs.map(([verb, purpose]) => (
                  <tr key={verb}>
                    <td>
                      <code>{verb}</code>
                    </td>
                    <td>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <h2 id="network">What uses the network</h2>
      <p>
        <code>run</code>, <code>corpus</code>, <code>import</code>,{" "}
        <code>parse</code>, <code>gate</code>, <code>probe</code>,{" "}
        <code>shadow</code>, <code>reconcile</code>, <code>receipts</code>,{" "}
        <code>activate</code> and <code>versions</code> make no network call
        of any kind. Licensing is offline: <code>activate</code> prints a
        request you carry to ivren.io and opens no connection. The one
        exception is <code>import -openmrs</code>, which reads the server you
        name.
      </p>
      <ul>
        <li>
          <code>engine</code> delivers off the machine only to approved
          targets, at their pinned addresses, over TLS or SSH, or in the clear
          by plain FTP, MLLP, TCP or ASTM to a target declared plaintext; a production
          target needs a second person&rsquo;s approval. A running engine also checks its
          licence with ivren.io about once a week.
        </li>
        <li>
          <code>replay</code> sends only to approved, pinned, non-production
          targets.
        </li>
        <li>
          <code>registry pull</code> reads a pack registry over HTTPS from a
          pinned host, and <code>dicom</code> checks an approved imaging
          node over TLS.
        </li>
        <li>
          <code>imaging</code> runs the imaging gateway, which receives and
          forwards DICOM over TLS and fetches prior studies from an archive,
          and a test archive that holds synthetic studies only.
        </li>
        <li>
          <code>credential udap-register</code> registers with a UDAP server
          through an approved target; nothing else in{" "}
          <code>credential</code> uses the network.
        </li>
        <li>
          <code>ask</code>, <code>explain</code> and Orion reach Ivren&rsquo;s
          control plane; message content is refused on the machine before a
          connection opens.
        </li>
        <li>
          OpenTelemetry export sends nothing until a collector is set, and
          then only to it.
        </li>
      </ul>

      <h2 id="exit-codes">Exit codes</h2>
      <p>
        One vocabulary across the CLI, built for CI pipelines. Missing
        evidence can never become PASS.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[320px]">
          <thead>
            <tr>
              <th>Code</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {EXIT_CODES.map((e) => (
              <tr key={e.code}>
                <td>
                  <code>{e.code}</code>
                </td>
                <td>{e.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
