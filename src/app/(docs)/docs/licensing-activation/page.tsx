import type { Metadata } from "next";
import Link from "next/link";
import { docsMetadata } from "@/lib/docs-metadata";

export const metadata: Metadata = docsMetadata("/docs/licensing-activation");

export default function LicensingActivationPage() {
  return (
    <div>
      <h1>Licensing and activation</h1>
      <p>
        Mapping your interfaces is free and needs no licence.
        Paid plans run the engine and are priced per site, per year — see{" "}
        <a href="/pricing">Pricing</a>, and{" "}
        <a href="/licensing">Licensing and billing</a> for the full
        purchase path.
      </p>

      <h2 id="online">The licence</h2>
      <p>A licence is a signed key (Ed25519), verified locally by the product. Activation also works fully offline, in both directions: nothing about it requires the machine to be online.</p>

      <h2 id="air-gapped">Air-gapped activation</h2>
      <ol>
        <li>
          The product generates an activation request — armored text, safe
          to print or carry on USB.
        </li>
        <li>
          Bring it to <a href="/activate">ivren.io/activate</a> from any
          connected machine, or send it to us.
        </li>
        <li>Load the signed licence back into Ivren.</li>
      </ol>
      <p>From a prompt:</p>
      <pre data-language="shell">
        <code>{`ivren activate -key KEY > request.txt
ivren activate -licence licence.txt
ivren activate`}</code>
      </pre>
      <p>
        The first writes the request, the second installs what you bring
        back, and the third says what the licence allows. The licence is kept
        in <code>%LOCALAPPDATA%\Ivren</code>, or{" "}
        <code>~/.local/state/ivren</code> on Linux. Set{" "}
        <code>IVREN_LICENCE_DIR</code> to use another folder.
      </p>
      <p>
        Line-wrapping by email clients cannot break the request — it&rsquo;s
        deliberately robust to that.
      </p>

      <h2 id="connections">When Ivren connects</h2>
      <p>
        Air-gapped machines never contact us. Ivren connects to ivren.io
        only to activate online, to check its licence about once a week, and when you use an AI feature, and it never
        sends messages or patient data.
      </p>
      <p>
        The weekly check is made by a running engine, however the machine was
        activated. It sends the licence&rsquo;s ID, the machine&rsquo;s hashed
        fingerprint and the engine&rsquo;s version. If there is no answer,
        it tries again within the hour. Once a machine has confirmed its
        licence online, going 14 days past a missed weekly check has the same
        effect as a lapse, until it connects again. A machine that has never
        connected is not affected. If the licence has been revoked, deployed routes keep running and changes are refused.
      </p>
      <p>
        A lapse never stops patient traffic. Routes already deployed keep
        running, and restart after a reboot, with approved production
        delivery; the engine prints a notice when it starts. Commands that
        change the estate or that a paid licence adds, such as deploying,
        adding a route, replay and gates, refuse with exit code 4, REFUSED,
        until a new licence is installed. The one exception is{" "}
        <a href="#emergency">below</a>. A licence that carries a continuity
        date, 30 days after expiry, keeps Ivren&rsquo;s support until then;
        after it, routes keep running without updates or support.
      </p>
      <p>
        An expired or unlicensed install never locks the user out of{" "}
        <code>activate</code>, <code>help</code>, <code>version</code>, or
        uninstall. Backup, restore, accounts, the audit trail and opening a
        message export always work too.
      </p>

      <h2 id="emergency">Fixing a route after a lapse</h2>
      <p>
        One kind of change still works: an edit to a route that is already
        deployed, once a second person has approved exactly that edit in the
        console, as a <Link href="/docs/moving-routes">route bundle</Link> or a{" "}
        <Link href="/docs/shadow-and-cutover">cutover</Link>. It cannot add a route.
      </p>

      <h2 id="seats">Machines and machine binding</h2>
      <p>
        A plan counts machines, never people. A machine licence binds to a
        machine via a privacy-preserving fingerprint
        — hashed hardware signals. The license server never learns
        hostnames or MAC addresses. A swapped network card does not count as
        a new machine (threshold matching). Site licenses exist with no machine
        binding, for fleet installs.
      </p>
    </div>
  );
}
