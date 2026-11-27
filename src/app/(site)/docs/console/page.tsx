import type { Metadata } from "next";

export const metadata: Metadata = { title: "The console" };

export default function ConsolePage() {
  return (
    <div>
      <h1>The console</h1>
      <p>
        Ivren serves a local web console from the binary itself, bound to{" "}
        <code>127.0.0.1</code> only. It never binds a public interface.
        It reaches the network only for what you set up: online activation,
        Orion, sign-in through your own identity provider, and the targets
        your routes deliver to.
      </p>

      <h2 id="screens">Screens</h2>
      <p>
        Each person sees the screens their role can open. Among them:
      </p>
      <ul>
        <li>
          <strong>Estate</strong>: Overview, Fleet, Interfaces, Migration,
          History, Drift, Terminology, Map, Assisted mapping and Packs.
        </li>
        <li>
          <strong>Operations</strong>: Messages, Documents, Queues, Dead
          letters, Alerts, Downtime, AI services, Routes, Targets, Engine, and
          the Console, a terminal in tabs.
        </li>
        <li>
          <strong>Assurance</strong>: Imaging, Runs &amp; gates, Shadow run,
          Chaos, Wire and FHIR facade.
        </li>
        <li>
          <strong>Money</strong>: Reconciliation, Claims and Value.
        </li>
        <li>
          <strong>Compliance</strong>: Audit, Encryption, Consent, Patient
          identity, Submissions, Health exchange, HIE documents, Receipts,
          Evidence, Retention, Identity and Access.
        </li>
        <li>
          <strong>System</strong>: Metrics, Continuity and Settings.
        </li>
        <li>
          <strong>Orion</strong>, Ivren&rsquo;s assistant, beside every
          screen.
        </li>
      </ul>

      <h2 id="findings">Findings, not errors</h2>
      <p>
        When Ivren can&rsquo;t fully process something — a malformed export,
        a truncated file — it surfaces a located finding rather than
        failing silently or aborting the whole import. A finding tells you
        exactly what and where; the rest of the import proceeds.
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
