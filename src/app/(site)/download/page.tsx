import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import {
  artifactHref,
  artifacts,
  installerRequestHref,
  linuxDeb,
  linuxRequestHref,
  linuxRpm,
  windowsInstaller,
  windowsMsi,
} from "@/lib/releases";

export const metadata: Metadata = pageMetadata({
  title: "Download",
  path: "/download",
  description:
    "Get Ivren for Windows, as an installer or an MSI, and for Linux servers, as a .deb or .rpm. It needs no cloud service and runs fully offline.",
});

const code = (s: string) => (
  <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.9em]">
    {s}
  </code>
);

const STEPS = [
  {
    title: "Download",
    body: (
      <>
        {code(windowsInstaller.file)} for a single machine, or the{" "}
        {code(windowsMsi.file)} to deploy to many. A Linux server takes the{" "}
        {code(".deb")} or {code(".rpm")}.
      </>
    ),
  },
  {
    title: "Install",
    body: "The installer sets Ivren up for the person signed in and needs no administrator rights. IT can push the MSI with the tools it already uses. On Linux, install the package and run the engine as a service.",
  },
  {
    title: "Look around",
    body: "Mapping your interfaces needs no account, no key and no network. To run the engine, activate the machine with your licence key. A machine with no connection uses a request file at ivren.io/activate.",
  },
];

const FACTS = [
  "Everything but Orion works with no connection. The console opens at 127.0.0.1 and is never served to the network.",
  "Ivren connects to ivren.io only to activate online, to check its licence about once a week, and when you use an AI feature. It never sends us messages or patient data.",
  "An air-gapped machine never contacts us.",
];

const REQUIREMENTS = [
  "Windows 10 or 11, x64, for the Windows installers",
  "The Microsoft Edge WebView2 runtime. It is part of Windows 11; on Windows 10 the installer adds it if it is missing, which needs a connection once. Deploy WebView2 first on an air-gapped Windows 10 machine",
  "No administrator rights for the per-user installer",
  "On Linux, an x64 server with systemd 250 or later: RHEL, Rocky or AlmaLinux 9, Debian 12, Ubuntu 24.04, or newer. Tested on Rocky Linux 9 and 10 and Debian 13",
];

function Platform({
  id,
  name,
  detail,
  guide,
  children,
}: {
  id: string;
  name: string;
  detail: string;
  guide: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-24 flex-col rounded-2xl border border-white/10 bg-paper p-6 sm:p-8"
    >
      <h2 className="display-sm">{name}</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
        {detail}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {children}
      </div>
      <Link
        href={guide.href}
        className="mt-5 text-sm text-accent hover:text-accent-strong"
      >
        {guide.label}
      </Link>
    </div>
  );
}

export default function DownloadPage() {
  const windows = artifactHref(windowsInstaller.file);
  const msi = artifactHref(windowsMsi.file);
  const deb = artifactHref(linuxDeb.file);
  const rpm = artifactHref(linuxRpm.file);

  return (
    <>
      <PageHero
        title="Get Ivren."
        intro={
          <>
            <strong>For Windows, and for Linux servers.</strong> The console
            and the engine come together, and nothing is uploaded.
          </>
        }
      >
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Platform
            id="windows"
            name="Windows"
            detail="Windows 10 and 11, x64. The console and the engine in one app."
            guide={{ href: "/docs/quick-start", label: "Quick start" }}
          >
            {windows && msi ? (
              <>
                <Button href={windows} plain>
                  Download for Windows
                </Button>
                <Button href={msi} plain variant="secondary">
                  Download the .msi
                </Button>
              </>
            ) : (
              <Button href={installerRequestHref} plain>
                Email us for the installer
              </Button>
            )}
          </Platform>
          <Platform
            id="linux"
            name="Linux server"
            detail="RHEL, Rocky, AlmaLinux, Debian and Ubuntu, x64. The engine runs under systemd."
            guide={{ href: "/docs/linux-server", label: "Install guide" }}
          >
            {deb && rpm ? (
              <>
                <Button href={deb} plain>
                  Download the .deb
                </Button>
                <Button href={rpm} plain variant="secondary">
                  Download the .rpm
                </Button>
              </>
            ) : (
              <Button href={linuxRequestHref} plain>
                Email us for the package
              </Button>
            )}
          </Platform>
        </div>
      </PageHero>

      <Section>
        <ol className="grid gap-10 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.title}>
                            <h2 className="display-sm">
                {step.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <h2 id="releases" className="display-sm scroll-mt-24">
          Releases
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-ink-label">
                <th className="py-2.5 pr-4 font-medium">Version</th>
                <th className="py-2.5 pr-4 font-medium">File</th>
                <th className="py-2.5 pr-4 font-medium">For</th>
                <th className="py-2.5 font-medium">SHA-256</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-soft">
              {artifacts.map((a) => {
                const href = artifactHref(a.file);
                return (
                  <tr key={a.file}>
                    <td className="py-3 pr-4 font-mono text-ink">
                      {company.version}
                    </td>
                    <td className="py-3 pr-4 font-mono text-ink-secondary">
                      {href ? (
                        <a
                          href={href}
                          className="text-accent hover:text-accent-strong"
                        >
                          {a.file}
                        </a>
                      ) : (
                        a.file
                      )}
                    </td>
                    <td className="py-3 pr-4 text-ink-secondary">
                      {a.detail}
                    </td>
                    <td className="py-3 text-xs text-ink-label">
                      published with the release
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-label">
          Every release comes with a SHA-256 checksum and a signed manifest
          (Ed25519). Check them before you install.
        </p>
      </Section>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="display-sm">Good to know</h2>
            <ul className="mt-4 space-y-3">
              {FACTS.map((f) => (
                <li
                  key={f}
                  className="border-t border-hairline-soft pt-3 text-sm leading-relaxed text-ink-secondary"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-sm">
              What it needs
            </h2>
            <ul className="mt-4 space-y-3">
              {REQUIREMENTS.map((f) => (
                <li
                  key={f}
                  className="border-t border-hairline-soft pt-3 text-sm leading-relaxed text-ink-secondary"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
