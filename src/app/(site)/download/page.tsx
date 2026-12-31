import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import {
  artifactHref,
  artifacts,
  comingSoon,
  installerRequestHref,
} from "@/lib/releases";

export const metadata: Metadata = pageMetadata({
  title: "Download",
  path: "/download",
  description:
    "Get Ivren for Windows, as an installer for one person or an MSI for managed deployment. macOS, Linux and a server container are coming soon. It needs no cloud service and runs fully offline.",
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
        {code(artifacts[0].file)} for a single machine, or the{" "}
        {code(artifacts[1].file)} to deploy to many.
      </>
    ),
  },
  {
    title: "Install",
    body: "The installer sets Ivren up for the person signed in and needs no administrator rights. IT can push the MSI with the tools it already uses.",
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
];

export default function DownloadPage() {
  const primary = artifactHref(artifacts[0].file);

  return (
    <>
      <PageHero
        title="Get Ivren."
        intro={
          <>
            <strong>One app, for Windows.</strong> The console and the engine
            come together, and nothing is uploaded.
          </>
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={primary ?? installerRequestHref}
            external={!primary}
            className="w-full sm:w-auto"
          >
            {primary
              ? `Download ${company.version} for Windows`
              : `Ask for the ${company.version} installer`}
          </Button>
          <Button
            href="/docs/quick-start"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Quick start
          </Button>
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
        <h2 className="display-sm">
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
        <h3 className="mt-10 text-lg font-medium text-ink">Coming soon</h3>
        <ul className="mt-3 divide-y divide-hairline-soft text-sm">
          {comingSoon.map((p) => (
            <li key={p.label} className="flex gap-4 py-3">
              <span className="w-32 shrink-0 text-ink">{p.label}</span>
              <span className="text-ink-secondary">{p.detail}</span>
            </li>
          ))}
        </ul>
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
