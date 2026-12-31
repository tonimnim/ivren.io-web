import type { Metadata } from "next";
import Link from "next/link";
import { docsMetadata } from "@/lib/docs-metadata";
import { artifacts } from "@/lib/releases";

export const metadata: Metadata = docsMetadata("/docs/quick-start");

export default function QuickStartPage() {
  return (
    <div>
      <h1>Quick start</h1>
      <p>Five steps. Your licence key comes from your ivren.io organisation; the engine needs no connection to run.</p>

      <h2 id="download">Download</h2>
      <p>
        Get the desktop app for Windows 10/11 (x64) from the{" "}
        <a href="/download">Download page</a>:{" "}
        <code>{artifacts[0].file}</code> for a single machine, or the MSI to
        deploy across a fleet. On a Linux server, follow{" "}
        <Link href="/docs/linux-server">Install on a Linux server</Link>{" "}
        instead of this page.
      </p>

      <h2 id="run">Install it</h2>
      <p>
        The installer sets Ivren up for the signed-in user and needs no
        administrator rights. IT can push the MSI through its usual
        deployment tooling instead.
      </p>

      <h2 id="setup">Create the administrator</h2>
      <p>
        On first run Ivren asks you to create the first account, the
        administrator: a username, a password, and a 6-digit code from an
        authenticator app you scan in the same step. Nobody can register
        themselves; the administrator adds colleagues later on the Access
        screen. The engine does not start until this account exists.
      </p>

      <h2 id="activate">Activate</h2>
      <p>
        To run the engine, an owner or administrator opens Settings, presses{" "}
        <strong>Activate this machine</strong> on the Licence card and enters
        the licence key. A machine with no internet writes a request file
        instead; bring it to <a href="/activate">ivren.io/activate</a> from
        any connected computer and load the licence back. Mapping and
        analysing an estate needs no licence.
      </p>

      <h2 id="open">Open Ivren</h2>
      <p>
        Ivren opens in its own window, serving a local console at{" "}
        <code>127.0.0.1</code>. From there:
      </p>
      <ul>
        <li>
          Click <strong>Explore with sample data</strong> to load the
          bundled synthetic sample interfaces — the full product, no file of
          your own required.
        </li>
        <li>
          Or drop your own configuration exports. See{" "}
          <Link href="/docs/importing-your-estate">Importing your estate</Link>{" "}
          for the export steps.
        </li>
      </ul>

      <h2 id="next">Next</h2>
      <p>
        Carry a test message end to end with{" "}
        <Link href="/docs/your-first-route">Your first route</Link>, or read{" "}
        <Link href="/docs/console">The console</Link> for a tour of the screens.
      </p>
    </div>
  );
}
