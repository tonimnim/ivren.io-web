import Image from "next/image";
import { Section, Container } from "@/components/container";
import { Button } from "@/components/button";
import { MessageDemo } from "@/components/hero/message-hero";
import { OrionDemo } from "@/components/orion/orion-demo";
import {
  OrionFrame,
  OrionQuestion,
  RestsOn,
} from "@/components/orion/orion-panel";
import { GetIvren } from "@/components/get-ivren";
import { TerminalPanel } from "@/components/terminal-panel";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";
import consoleAudit from "../../../public/product/console-audit.webp";

/*
 * openGraph is spelled out in full rather than just adding `url`:
 * metadata merges shallowly, so a partial object here would replace the
 * root layout's openGraph entirely and drop title/description/siteName.
 */
export const metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website" as const,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

const FORMATS = [
  { name: "HL7 v2", note: "admissions, orders, results", tilt: "-rotate-3" },
  { name: "FHIR", note: "R4 and R5, JSON and XML", tilt: "rotate-2 lg:translate-y-6" },
  { name: "DICOM", note: "imaging and worklists", tilt: "-rotate-1 lg:-translate-y-3" },
  { name: "X12", note: "claims and eligibility", tilt: "rotate-3 lg:translate-y-4" },
  { name: "C-CDA", note: "clinical documents", tilt: "rotate-1 lg:-translate-y-2" },
  { name: "NCPDP", note: "pharmacy claims", tilt: "-rotate-2 lg:translate-y-5" },
  { name: "ASTM", note: "lab analyzers", tilt: "rotate-2 lg:-translate-y-1" },
  { name: "JSON", note: "from REST APIs", tilt: "-rotate-3 lg:translate-y-3" },
];

const ORION_RULES = [
  "Shows its sources.",
  "Changes nothing by itself.",
  "Never sends message content.",
  "Says when it doesn't know.",
];

const MOVES = [
  {
    title: "Import it.",
    body: "Ivren reads your current engine's export, draws every interface in it, and says which ones it can carry.",
  },
  {
    title: "Shadow it.",
    body: "Run the new route on the same messages. Ivren delivers nothing and lists every field that came out different.",
  },
  {
    title: "Switch it.",
    body: "When the report reads zero, move that one interface. The rest stay where they are.",
  },
];

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <section>
        <Container className="grid items-center gap-14 pt-14 pb-16 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pb-28">
          <div>
            <h1 className="display-lg">
              See what breaks before you ship it.
            </h1>
            <p className="lead mt-8 max-w-[31rem]">
              Ivren is <strong>the interface engine for hospitals,</strong> with{" "}
              <strong>an AI assistant that knows your feeds.</strong>
            </p>
            <div className="mt-9 grid max-w-[31rem] gap-3 sm:grid-cols-2">
              <GetIvren />
            </div>
            <p className="mt-4 text-sm text-ink-label">
              Free to map every interface you have. No account.
            </p>
          </div>

          <figure className="relative lg:-mr-[16vw] lg:pb-24 xl:-mr-[12vw]">
            <div className="origin-left max-h-[19rem] overflow-hidden rounded-xl border border-white/[0.14] sm:max-h-[27rem] lg:max-h-none lg:rotate-[3deg] lg:rounded-2xl">
              <Image
                src={consoleAudit}
                alt="The Audit screen of the Ivren console: chain intact, 46 entries, checked just now."
                preload
                sizes="(min-width: 1024px) 60vw, 170vw"
                className="-ml-[31%] h-auto w-[170%] max-w-none lg:ml-0 lg:w-full"
              />
            </div>
            <OrionFrame className="relative mx-3 -mt-24 sm:mr-auto sm:max-w-[25rem] lg:absolute lg:bottom-0 lg:left-0 lg:mx-0 lg:mt-0 lg:w-[23rem] xl:-ml-10 xl:w-[25rem]">
              <div className="space-y-4 p-5">
                <OrionQuestion>Which feed needs me first?</OrionQuestion>
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  <strong className="font-semibold text-ink">
                    Orders to the reference lab.
                  </strong>{" "}
                  The lab has rejected 212 messages since 09:14. They are set
                  aside, not lost. The other 13 routes are delivering.
                </p>
                <RestsOn count={3} />
              </div>
            </OrionFrame>
          </figure>
        </Container>
      </section>

      <Section id="orion" className="scroll-mt-10 lg:!py-32">
        <h2 className="display-xl !text-[clamp(3.25rem,8.6vw,8rem)]">
          Ask why the
          <span className="step-in">lab feed stopped.</span>
        </h2>
        <p className="lead mt-10 max-w-[46ch] lg:mt-14">
          Orion is the AI assistant that <strong>knows your interfaces,</strong>{" "}
          shows its sources, and <strong>leaves every decision to you.</strong>{" "}
          It comes with every paid plan.
        </p>
        <div className="mt-10 lg:mt-16">
          <OrionDemo />
        </div>
        <div className="mt-12 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <ul className="grid gap-x-12 gap-y-2 text-lg font-medium tracking-[-0.02em] text-ink sm:grid-cols-2">
            {ORION_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Button href="/docs/orion" variant="secondary">
            See what Orion can do
          </Button>
        </div>
      </Section>

      <Section className="!pt-10 lg:!pb-32">
        <h2 className="display-xl">
          It speaks
          <span className="step-in">hospital.</span>
        </h2>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:grid-cols-4">
          {FORMATS.map((f) => (
            <li
              key={f.name}
              className={`rounded-3xl border border-white/10 bg-surface p-5 sm:p-7 ${f.tilt}`}
            >
              <p className="text-[clamp(1.625rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.045em] text-ink">
                {f.name}
              </p>
              <p className="mt-3 text-sm leading-snug text-ink-secondary">
                {f.note}
              </p>
            </li>
          ))}
        </ul>
        <p className="lead mt-14 max-w-[46ch] lg:mt-20 lg:ml-auto">
          Over <strong>24 transports</strong>, from MLLP and SFTP to Kafka,
          IBM MQ and a serial cable. A message is{" "}
          <strong>on disk before Ivren acknowledges it.</strong>
        </p>
      </Section>

      <Section>
        <h2 className="display-lg">
          Change a field.
          <span className="step-in">See who breaks.</span>
        </h2>
        <p className="lead mt-8 max-w-[52ch]">
          Click a highlighted field in this admit message and give it a new
          value. Ivren replays recorded traffic through the change and names{" "}
          <strong>the systems it would break.</strong>
        </p>
        <div className="mt-12">
          <MessageDemo />
        </div>
        <p className="mt-4 text-sm text-ink-label">
          A demo with a made-up patient. It runs in this page.
        </p>
      </Section>

      <Section className="md:!py-36">
        <p className="statement max-w-[24ch] sm:max-w-none">
          When a feed stops, the queue is empty and the dashboard is green.{" "}
          <strong>Nothing looks wrong.</strong> The first alarm is a phone call
          from a ward asking where its results went.{" "}
          <strong>Ivren alerts on the silence.</strong>
        </p>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <h2 className="display-md">Your pipeline can say no.</h2>
            <p className="lead mt-7 max-w-[44ch]">
              <code className="font-mono text-[0.92em] text-ink">
                ivren gate
              </code>{" "}
              returns an exit code your CI already understands. 0 passes.
              Everything else stops the deploy.{" "}
              <strong>Missing evidence never counts as a pass.</strong>
            </p>
            <Button
              href="/docs/cli-reference"
              variant="secondary"
              className="mt-8"
            >
              CLI reference
            </Button>
          </div>
          <TerminalPanel />
        </div>
      </Section>

      <Section className="lg:!py-32">
        <h2 className="display-lg max-w-[17ch]">
          Leave your old engine one interface at a time.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
          {MOVES.map((m) => (
            <li key={m.title}>
              <h3 className="text-2xl tracking-[-0.035em] text-ink">
                {m.title}
              </h3>
              <p className="mt-3 max-w-[36ch] text-[17px] leading-normal text-ink-secondary">
                {m.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="lg:!py-32">
        <h2 className="display-xl">
          It stays
          <span className="step-in">inside.</span>
        </h2>
        <div className="mt-12 flex flex-col gap-9 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <p className="lead max-w-[48ch]">
            Ivren runs <strong>on your machine, with or without a network.</strong>{" "}
            No telemetry. It never sends us messages or patient data, and an
            air-gapped machine never contacts us at all.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <GetIvren />
            <Button href="/security" variant="secondary">
              Read the security page
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
