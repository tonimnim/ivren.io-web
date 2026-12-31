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
      ["docs", "Search the built-in help, offline: ivren docs \"how do I add a target\"."],
      ["install / uninstall", "Add Ivren to your PATH, or remove it."],
    ],
  },
  {
    title: "Engine and routes",
    verbs: [
      ["engine run / status / start / pause / stop", "Run the engine, and hold or release a route."],
      ["engine deadletter list / replay", "Parked messages."],
      ["engine queue retry", "Try a queue again now."],
      ["engine alert list / acknowledge", "Open alerts."],
      ["service engine install / remove / status / update / disk", "The engine as a Windows service."],
      ["plan", "Preview a route change."],
      ["routes allow-senders", "Name who may send to a route."],
      ["routes environment / export-bundle / import-bundle / bundles", "Move routes to production."],
      ["change propose / review / approve / show", "A change passed between people."],
      ["contract pin", "Pin a data contract."],
      ["consent classify / pin", "Consent rules for a route."],
      ["consent registry import / list / revoke", "Patients' directives."],
      ["consent alias list / add / remove", "Spellings of the same authority."],
      ["table import / export / coverage", "Code tables in a map."],
      ["program inspect", "What a program module imports and declares."],
      ["mandated pack list / pack sign / pin / monthly", "State registry packs and submissions."],
    ],
  },
  {
    title: "Test and compare",
    verbs: [
      ["run", "Compare two output sets: PASS or FAIL."],
      ["gate", "Decide whether a change may deploy."],
      ["replay", "Send the same messages to two approved test targets, and compare."],
      ["shadow", "Diff a proposed route against the incumbent's recorded output."],
      ["probe", "Dry-run a connector."],
      ["corpus ingest / list", "Sets of messages kept on this machine."],
      ["journey generate / check / edges", "Synthetic patient journeys."],
      ["kit issue / run / verify / schema", "Vendor self-test kit."],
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
      ["import redact", "Remove names and secrets from an export before you send it."],
      ["migrate draft", "Draft routes from an estate, never deployed."],
      ["spec", "Write an interface specification."],
      ["posture", "Which feeds carry data unencrypted."],
      ["certificates", "Certificate expiry."],
      ["wire census / reconcile / isd / rates / resolve", "What a network capture carried."],
      ["capacity plan", "Size storage."],
      ["terminology add / list / report / convert", "Whether the codes in use are still current."],
      ["reconcile", "Charges sent against charges billed."],
      ["report value", "Monthly value statement."],
    ],
  },
  {
    title: "Imaging",
    verbs: [
      ["imaging assurance", "Watch the imaging workflow."],
      ["imaging gateway serve", "Run the imaging gateway."],
      ["dicom echo / worklist", "Check an imaging node."],
    ],
  },
  {
    title: "Audit and evidence",
    verbs: [
      ["audit verify / search / siem", "The audit trail, and where it is sent."],
      ["receipts verify", "Delivery receipts."],
      ["evidence-pack layouts / generate / verify / render", "Safety files."],
      ["retention install / list / active", "Retention policy."],
      ["continuity export / verify / key", "Archived messages, readable without Ivren."],
      ["backup key / create / verify", "Back up the installation."],
      ["restore", "Restore a backup, here or on a new machine."],
      ["export open", "Open a sealed message export with its key."],
    ],
  },
  {
    title: "Packs, secrets, accounts",
    verbs: [
      ["packs list / show", "What the packs in this build cover."],
      ["registry pull / install / list / activate / rollback", "Signed packs."],
      ["credential", "The credential store. ivren help credential lists its commands."],
      ["account provision / begin / confirm", "Seal the root key, and create the first account."],
      ["account reset / finish", "The way back in for a locked-out administrator."],
      ["account custody / reseal", "What guards the root key."],
    ],
  },
  {
    title: "Orion",
    verbs: [
      ["ask", "Ask about the estate."],
      ["explain", "Explain one interface."],
      ["orion grant add / list / revoke", "Which AI tools may use Orion's lookups."],
      ["orion mcp", "Serve those lookups on this machine."],
    ],
  },
];

const EXIT_CODES = [
  { code: "0", meaning: "PASS" },
  { code: "1", meaning: "FAIL" },
  { code: "2", meaning: "Could not complete" },
  { code: "3", meaning: "INDETERMINATE" },
  { code: "4", meaning: "REFUSED. Also what a command that needs a licence returns without one" },
  {
    code: "75",
    meaning: "engine run only: it stopped because its queue could not be written, or it stepped down in a pair. Start it again",
  },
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
        name. <code>wire</code> reads a file, except <code>wire resolve</code>,
        which asks Oracle Health what site codes mean, through an approved
        target.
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
        <li>
          <code>audit verify</code> reads the locked copies in your own bucket,
          if you set one up; <code>-local-only</code> skips that. The console
          contacts your time-stamp authority and that bucket while it is open.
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
